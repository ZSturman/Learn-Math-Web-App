import Link from "next/link";

import { GentleCheck } from "@/components/interactive/GentleCheck";
import { InteractiveBlockRenderer } from "@/components/interactive/InteractiveBlockRenderer";
import { Disclosure } from "@/components/ui/Disclosure";
import type { LessonBlock } from "@/lib/types";

import styles from "./LessonPage.module.css";

export function renderBlock(block: LessonBlock) {
  switch (block.type) {
    case "intro":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          {block.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {block.support ? (
            <Disclosure summary="Optional support if this feels slippery" tone="support">
              <p>{block.support}</p>
            </Disclosure>
          ) : null}
        </section>
      );
    case "visual":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          {block.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <figure className={styles.figureCard}>
            <div className={styles.figurePlaceholder} aria-hidden="true">
              <div className={styles.figureLines} />
            </div>
            <figcaption>
              <strong>{block.figureLabel}</strong>
              <span>{block.figureSummary}</span>
            </figcaption>
          </figure>
        </section>
      );
    case "interactive":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          {block.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <InteractiveBlockRenderer interactiveId={block.interactiveId} />
        </section>
      );
    case "exampleGroup":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          <p>{block.intro}</p>
          <div className={styles.stack}>
            {block.examples.map((example) => (
              <Disclosure
                key={example.title}
                summary={
                  <span className={styles.exampleSummary}>
                    <span>{example.title}</span>
                    <small>{example.summary}</small>
                  </span>
                }
                tone="example"
              >
                {example.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </Disclosure>
            ))}
          </div>
        </section>
      );
    case "formalPeek":
      return (
        <section className={styles.block}>
          <Disclosure summary={block.title} tone="formal">
            {block.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {block.notation?.length ? (
              <ul className={styles.list}>
                {block.notation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </Disclosure>
        </section>
      );
    case "confusions":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          <div className={styles.confusionGrid}>
            {block.items.map((item) => (
              <article className={styles.confusionCard} key={item.confusion}>
                <h3>{item.confusion}</h3>
                <p>{item.reassurance}</p>
              </article>
            ))}
          </div>
        </section>
      );
    case "recap":
      return (
        <section className={`${styles.block} ${styles.recapCard}`}>
          <h2>{block.title}</h2>
          <p className={styles.mentalModel}>{block.mentalModel}</p>
          <ul className={styles.list}>
            {block.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      );
    case "check":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          <p>{block.intro}</p>
          <GentleCheck checkId={block.checkId} />
        </section>
      );
    case "connection":
      return (
        <section className={styles.block}>
          <h2>{block.title}</h2>
          {block.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className={styles.linkRow}>
            {block.links.map((link) => (
              <Link className="button-secondary" href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      );
    default:
      return null;
  }
}
