import Link from "next/link";

import styles from "./LessonHeader.module.css";

interface LessonHeaderProps {
  trackLabel: string;
  trackHref: string;
  onOpenDrawer: () => void;
}

export function LessonHeader({ trackLabel, trackHref, onOpenDrawer }: LessonHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.backLink} href={trackHref}>
          ← {trackLabel}
        </Link>
        <Link className={styles.brand} href="/">
          <span className={styles.brandMark}>MA</span>
        </Link>
        <button
          className={styles.resourcesButton}
          onClick={onOpenDrawer}
          type="button"
          aria-label="Open lesson resources"
        >
          Resources
        </button>
      </div>
    </header>
  );
}
