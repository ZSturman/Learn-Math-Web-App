import Link from "next/link";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <p className={styles.kicker}>Math Atlas</p>
            <p className={styles.copy}>
              A calm, visual, beginner-first place to learn the ideas behind calculus and linear algebra.
            </p>
          </div>
          <div className={styles.links}>
            <Link href="/roadmap">Roadmap</Link>
            <Link href="/glossary">Glossary</Link>
            <Link href="/how-to-use">How to use this site</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
