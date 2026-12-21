import { HeaderMenus } from "./HeaderMenus";
import s from "./Header.module.css";

export function Header() {
  return (
    <header className={s.header}>
      <HeaderMenus />
    </header>
  );
}
