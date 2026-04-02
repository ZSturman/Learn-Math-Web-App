"use client";

import { useCallback, useState } from "react";
import Link from "next/link";

import type { GlossaryTerm, LessonBlock } from "@/lib/types";

import { LessonDrawer } from "./LessonDrawer";
import { LessonHeader } from "./LessonHeader";
import { LessonStepper } from "./LessonStepper";
import styles from "./LessonPage.module.css";

interface LessonExperienceProps {
  title: string;
  strapline: string;
  blocks: LessonBlock[];
  trackLabel: string;
  trackHref: string;
  glossary: GlossaryTerm[];
  nextLessons: Array<{ title: string; href: string }>;
  lessonMeta: {
    summary: string;
    whyItMatters: string;
    time: string;
    difficulty: string;
  };
  accentColor: string;
}

export function LessonExperience({
  title,
  strapline,
  blocks,
  trackLabel,
  trackHref,
  glossary,
  nextLessons,
  lessonMeta,
  accentColor,
}: LessonExperienceProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [finished, setFinished] = useState(false);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const handleFinish = useCallback(() => setFinished(true), []);

  const recapBlock = blocks.find((b) => b.type === "recap");
  const mentalModel = recapBlock?.type === "recap" ? recapBlock.mentalModel : null;

  if (finished) {
    return (
      <div className={styles.lessonShell}>
        <LessonHeader
          trackLabel={trackLabel}
          trackHref={trackHref}
          onOpenDrawer={openDrawer}
        />
        <div className={styles.completionView}>
          <div className={styles.completionCard}>
            <p className={styles.completionLabel}>Lesson complete</p>
            <h1 className={styles.completionTitle}>{title}</h1>
            {mentalModel && (
              <p className={styles.mentalModel}>{mentalModel}</p>
            )}
            <div className={styles.completionNav}>
              {nextLessons.length > 0 && (
                <div className={styles.completionSection}>
                  <h2 className={styles.completionSectionTitle}>Continue learning</h2>
                  <div className={styles.completionLinks}>
                    {nextLessons.map((item) => (
                      <Link
                        className="button-primary"
                        href={item.href}
                        key={item.href}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div className={styles.completionSection}>
                <Link className="button-secondary" href={trackHref}>
                  ← Back to {trackLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <LessonDrawer
          open={drawerOpen}
          onClose={closeDrawer}
          trackLabel={trackLabel}
          trackHref={trackHref}
          glossary={glossary}
          nextLessons={nextLessons}
          lessonMeta={lessonMeta}
        />
      </div>
    );
  }

  return (
    <div
      className={styles.lessonShell}
      style={{ "--lesson-accent": accentColor } as React.CSSProperties}
    >
      <LessonHeader
        trackLabel={trackLabel}
        trackHref={trackHref}
        onOpenDrawer={openDrawer}
      />
      <div className={styles.heroCompact}>
        <p className={styles.eyebrow}>{trackLabel}</p>
        <h1>{title}</h1>
        <p className={styles.strapline}>{strapline}</p>
      </div>
      <LessonStepper blocks={blocks} onFinish={handleFinish} />
      <LessonDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        trackLabel={trackLabel}
        trackHref={trackHref}
        glossary={glossary}
        nextLessons={nextLessons}
        lessonMeta={lessonMeta}
      />
    </div>
  );
}
