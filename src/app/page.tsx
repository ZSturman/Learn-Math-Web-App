import Link from "next/link";

import { getTracks } from "@/lib/content";

import styles from "./appPages.module.css";

const trackStarts = {
  foundations: "/learn/foundations",
  calculus: "/learn/calculus",
  "linear-algebra": "/learn/linear-algebra",
};

export default function HomePage() {
  const tracks = getTracks();

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className="section-label">Beginner-first math for nervous learners</p>
          <h1>Calculus and linear algebra can feel understandable.</h1>
          <p>
            Math Atlas is designed for people who want intuition before notation, calm pacing instead of pressure, and visual explanations that make abstract ideas feel grounded.
          </p>
        </div>
        <div className={styles.heroActions}>
          <Link className="button-primary" href="/how-to-use">
            Start the recommended path
          </Link>
          <Link className="button-secondary" href="/roadmap">
            Explore by curiosity
          </Link>
        </div>
        <div className={styles.heroMeta}>
          <span>Intuition before formalism</span>
          <span>Optional real-life examples</span>
          <span>Low-pressure interactive checks</span>
          <span>Static, fast, and keyboard-friendly</span>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <p className="section-label">Recommended learner journey</p>
            <div className={styles.journey}>
              {[
                "Start with how to use the site and the roadmap so nothing feels hidden.",
                "Build shared foundations for relationships, graphs, position, and representation.",
                "Learn calculus as the study of change, rate, buildup, and local decision-making.",
                "Learn linear algebra as the study of vectors, transformations, alignment, and stable structure.",
                "Finish with bridge lessons that connect the two subjects in graphics, optimization, and dynamical systems.",
              ].map((step, index) => (
                <div className={styles.journeyStep} key={step}>
                  <strong>{index + 1}</strong>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.callout}>
            <h2>Confusion is normal here</h2>
            <p>
              Every lesson uses progressive disclosure. You can stay with the plain-English explanation, open a real-life example for more grounding, or peek at the notation only when you are ready.
            </p>
            <p>
              The goal is not to make you feel behind. The goal is to make the ideas feel reachable.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className="section-label">Main learning tracks</p>
        <div className={styles.cardGrid}>
          {tracks.map((track) => (
            <article className={styles.card} key={track.slug}>
              <h2>{track.title}</h2>
              <p>{track.description}</p>
              <p>{track.learnerPromise}</p>
              <Link className={styles.trackLink} href={trackStarts[track.slug]}>
                Open {track.title}
              </Link>
            </article>
          ))}
          <article className={styles.card}>
            <h2>Connections</h2>
            <p>See where change and transformation meet in optimization, graphics, and simulation.</p>
            <p>This is where the two subjects stop feeling separate and start feeling like cooperating tools.</p>
            <Link className={styles.trackLink} href="/connections">
              Open Connections
            </Link>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <p className="section-label">What the site includes</p>
        <div className={styles.cardGrid}>
          {[
            {
              title: "Visual explanations",
              body: "Every major lesson includes a visual section so the core idea has a shape, not just a sentence.",
            },
            {
              title: "Try-it interactions",
              body: "Client-side interactive SVG explorations let you drag, compare, and tune ideas without requiring a backend.",
            },
            {
              title: "Real-life examples",
              body: "Every major concept includes collapsible real-life examples you can skip or open depending on what you need.",
            },
            {
              title: "Gentle checks",
              body: "Optional mini-checks help you test intuition without making the experience feel graded.",
            },
          ].map((item) => (
            <article className={styles.card} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
