import Link from "next/link";

import styles from "./appPages.module.css";

export default function NotFoundPage() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <p className="section-label">Page not found</p>
        <h1>This page wandered off the map.</h1>
        <p>The learning path is still intact. You can head back home or open the roadmap.</p>
      </div>
      <div className={styles.heroActions}>
        <Link className="button-primary" href="/">
          Go home
        </Link>
        <Link className="button-secondary" href="/roadmap">
          Open roadmap
        </Link>
      </div>
    </section>
  );
}
