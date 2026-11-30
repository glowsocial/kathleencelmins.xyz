import Link from "next/link";
import Doodle from "./Doodle";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-name">
          Kathleen Celmins
          <Doodle name="sparkle" className="name-sparkle" />
        </Link>
        <nav aria-label="Main navigation">
          <ul className="site-nav">
            <li>
              <Link href="/writing">Writing</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/speaking">Speaking</Link>
            </li>
            <li>
              <Link href="/archive">Archive</Link>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
