import type { PropsWithChildren, ReactNode } from "react";

import styles from "./Disclosure.module.css";

interface DisclosureProps extends PropsWithChildren {
  summary: ReactNode;
  defaultOpen?: boolean;
  tone?: "example" | "formal" | "support";
}

export function Disclosure({
  summary,
  defaultOpen = false,
  tone = "example",
  children,
}: DisclosureProps) {
  return (
    <details className={`${styles.disclosure} ${styles[tone]}`} open={defaultOpen}>
      <summary className={styles.summary}>{summary}</summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
