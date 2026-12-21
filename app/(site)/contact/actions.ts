"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { checkInquiry, inquiryTypes, toInquiryRow, type InquiryErrors, type InquiryRow } from "@/lib/inquiry";

export type InquiryResult = { ok: boolean; message: string; errors?: InquiryErrors };

const DONE: InquiryResult = { ok: true, message: "상담 신청이 접수되었습니다." };
const FAILED: InquiryResult = { ok: false, message: "접수하지 못했습니다. 입력한 내용은 그대로 남아 있습니다. 잠시 뒤 다시 보내거나 전화·메일로 연락해 주세요." };
const UNKNOWN: InquiryResult = { ok: false, message: "접수 여부를 확인하지 못했습니다. 같은 내용을 다시 보내도 한 번만 접수됩니다. 계속 안 되면 전화·메일로 연락해 주세요." };
const LIMIT = 5;
const WINDOW_SECONDS = 600;

class StatusError extends Error {}

function reason(error: unknown) {
  if (error instanceof StatusError) return error.message;
  return error instanceof Error ? error.name : "unknown";
}

function post(url: string, token: string, body: unknown, extra: Record<string, string> = {}) {
  return fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...extra },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
}

function rowId(formId: string, read: (key: string) => string) {
  const content = JSON.stringify([formId, toInquiryRow(read, new Date(0))]);
  const hex = createHash("sha256").update(content).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

async function tooMany() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    console.error("inquiry rate limit is not configured");
    return false;
  }
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const key = `lairi-inquiry:${createHash("sha256").update(ip).digest("hex")}`;
  try {
    const response = await post(`${url}/multi-exec`, token, [["SET", key, 0, "EX", WINDOW_SECONDS, "NX"], ["INCR", key], ["EXPIRE", key, WINDOW_SECONDS, "NX"]]);
    if (!response.ok) throw new StatusError(`status ${response.status}`);
    const [created, count] = (await response.json()) as { result?: unknown; error?: string }[];
    if (!created || created.error || typeof count?.result !== "number") throw new StatusError("command failed");
    return count.result > LIMIT;
  } catch (error) {
    console.error("inquiry rate limit unavailable", reason(error));
    return false;
  }
}

async function save(id: string, row: InquiryRow) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new StatusError("not configured");
  const response = await post(`${url}/rest/v1/inquiries`, key, { ...row, id, type: "강의·자문" }, { apikey: key, Prefer: "return=minimal" });
  if (response.status === 409) return;
  if (!response.ok) throw new StatusError(`status ${response.status}`);
}

async function notify(id: string, label: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_NOTIFY_TO;
  const from = process.env.INQUIRY_NOTIFY_FROM;
  if (!key || !to || !from) throw new StatusError("not configured");
  const response = await post("https://api.resend.com/emails", key, {
    from,
    to,
    subject: `[연구원 누리집] ${label} 상담 신청`,
    text: `${label} 상담 신청이 접수되었습니다.\n이름, 연락처와 문의 내용은 문의함에서 확인해 주세요.\nhttps://mook.jachiai.kr/admin/inquiries`,
  }, { "Idempotency-Key": id });
  if (!response.ok) throw new StatusError(`status ${response.status}`);
}

export async function submitInquiry(data: FormData): Promise<InquiryResult> {
  const read = (key: string) => {
    const value = data.get(key);
    return typeof value === "string" ? value : "";
  };
  if (read("website") || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(read("id"))) return FAILED;

  const errors = checkInquiry(read);
  if (Object.keys(errors).length > 0) return { ok: false, message: "표시된 항목을 확인해 주세요.", errors };
  if (await tooMany()) return { ok: false, message: "짧은 시간에 여러 번 신청되었습니다. 10분 뒤 다시 보내거나 전화·메일로 연락해 주세요." };

  const id = rowId(read("id"), read);
  try {
    await save(id, toInquiryRow(read, new Date()));
  } catch (error) {
    console.error("inquiry save failed", reason(error));
    return error instanceof StatusError ? FAILED : UNKNOWN;
  }
  try {
    await notify(id, (inquiryTypes.find(({ id }) => id === read("type")) ?? inquiryTypes[0]).label);
  } catch (error) {
    console.error("inquiry mail failed", reason(error));
  }
  return DONE;
}
