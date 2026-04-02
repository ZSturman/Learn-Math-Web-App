import Link from "next/link";

import styles from "../appPages.module.css";

export const metadata = {
  title: "How to use Math Atlas",
};

export default function HowToUsePage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className="section-label">How to use this site</p>
          <h1>Move slowly. Skip freely. Come back often.</h1>
          <p>
            This site is designed for learners who want conceptual footing first. You do not have to read every section in order to make progress.
          </p>
        </div>
        <div className={styles.heroActions}>
          <Link className="button-primary" href="/roadmap">
            Open the roadmap
          </Link>
          <Link className="button-secondary" href="/learn/foundations">
            Begin with foundations
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.cardGrid}>
          {[
            {
              title: "Start with the plain-English core",
              body: "Every lesson begins by explaining what the idea is for before leaning on notation.",
            },
            {
              title: "Use the visual section early",
              body: "If the words feel abstract, the visual explanation often creates the first real hook.",
            },
            {
              title: "Open examples only when helpful",
              body: "Real-life examples are collapsible and optional. They exist to ground the idea, not to slow you down.",
            },
            {
              title: "Treat checks as practice, not judgment",
              body: "The mini-checks are there to expose and reinforce intuition. They are intentionally low-pressure.",
            },
          ].map((card) => (
            <article className={styles.card} key={card.title}>
              <h2>{card.title}</h2>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <p className="section-label">Accessibility and pacing</p>
            <ul className={styles.list}>
              <li>Interactive controls are keyboard reachable and use standard form elements.</li>
              <li>Reduced-motion preferences are respected for transitions and interactive motion.</li>
              <li>The glossary is always available when a word feels unfamiliar.</li>
              <li>You can move non-linearly through the roadmap if a topic already matters to you.</li>
            </ul>
          </div>
          <div className={styles.callout}>
            <h2>Suggested first visit</h2>
            <p>
              Open the roadmap, scan the full shape of the site, then take the foundations track. That usually lowers anxiety because you can see where each topic is headed before you begin.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
