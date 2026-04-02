import Link from "next/link";

import styles from "./SiteHeader.module.css";

const navItems = [
  { href: "/roadmap", label: "Roadmap" },
  { href: "/how-to-use", label: "How to use" },
  { href: "/learn/foundations", label: "Foundations" },
  { href: "/learn/calculus", label: "Calculus" },
  { href: "/learn/linear-algebra", label: "Linear algebra" },
  { href: "/connections", label: "Connections" },
  { href: "/glossary", label: "Glossary" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <Link className={styles.brand} href="/">
            <span className={styles.brandMark}>MA</span>
            <span>
              <strong>Math Atlas</strong>
              <span className={styles.brandSub}>Beginner-first calculus and linear algebra</span>
            </span>
          </Link>
          <nav aria-label="Primary">
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link className={styles.navLink} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
