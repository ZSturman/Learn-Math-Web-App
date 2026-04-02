import { GlossaryExplorer } from "@/components/glossary/GlossaryExplorer";
import { getGlossaryTerms } from "@/lib/content";

import styles from "../appPages.module.css";

export const metadata = {
  title: "Math Atlas glossary",
};

export default function GlossaryPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className="section-label">Glossary</p>
          <h1>Plain-English anchors for the words that show up often.</h1>
          <p>
            Each glossary entry starts with an intuition-first description, then shows how the same idea is usually written more formally.
          </p>
        </div>
      </section>
      <section className={styles.section}>
        <GlossaryExplorer terms={getGlossaryTerms()} />
      </section>
    </div>
  );
}
