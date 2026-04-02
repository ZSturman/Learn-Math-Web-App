import Link from "next/link";

import { getGlossaryTerm, getLesson, getLessonHref } from "@/lib/content";
import type { GlossaryTerm, LessonMeta, SectionSlug, TrackSlug } from "@/lib/types";

import { LessonExperience } from "./LessonExperience";

import styles from "./LessonPage.module.css";

function formatTrack(track: SectionSlug) {
  switch (track) {
    case "foundations":
      return "Foundations";
    case "calculus":
      return "Calculus";
    case "linear-algebra":
      return "Linear algebra";
    case "connections":
      return "Connections";
  }
}

function getAccent(track: SectionSlug) {
  switch (track) {
    case "calculus":
      return "var(--accent-blue)";
    case "linear-algebra":
      return "var(--accent-sage)";
    case "connections":
      return "var(--accent-ink)";
    default:
      return "var(--accent-sand)";
  }
}

function getTrackHref(track: SectionSlug) {
  return track === "connections" ? "/connections" : `/learn/${track}`;
}

interface LessonPageProps {
  lesson: LessonMeta;
}

export function LessonPage({ lesson }: LessonPageProps) {
  const nextLessons = lesson.nextLessons
    .map((id) => {
      const [track, slug] = id.split(":") as [SectionSlug, string];
      const target = getLesson(track, slug);

      if (!target) {
        return null;
      }

      return {
        title: target.title,
        href: getLessonHref(track, slug),
      };
    })
    .filter(Boolean) as Array<{ title: string; href: string }>;

  const glossary = lesson.glossaryTerms
    .map((slug) => getGlossaryTerm(slug))
    .filter(Boolean) as GlossaryTerm[];

  const trackLabel = formatTrack(lesson.track);

  return (
    <LessonExperience
      title={lesson.title}
      strapline={lesson.strapline}
      blocks={lesson.blocks}
      trackLabel={trackLabel}
      trackHref={getTrackHref(lesson.track)}
      glossary={glossary}
      nextLessons={nextLessons}
      lessonMeta={{
        summary: lesson.summary,
        whyItMatters: lesson.whyItMatters,
        time: lesson.time,
        difficulty: lesson.difficulty,
      }}
      accentColor={getAccent(lesson.track)}
    />
  );
}

interface TrackHubProps {
  track: {
    slug: TrackSlug;
    title: string;
    eyebrow: string;
    description: string;
    learnerPromise: string;
  };
  lessons: LessonMeta[];
}

export function TrackHub({ track, lessons }: TrackHubProps) {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>{track.eyebrow}</p>
        <h1>{track.title}</h1>
        <p className={styles.strapline}>{track.description}</p>
        <p className={styles.summary}>{track.learnerPromise}</p>
      </section>
      <section className={styles.catalog}>
        {lessons.map((lesson, index) => (
          <article className={styles.catalogCard} key={lesson.slug}>
            <p className={styles.lessonNumber}>Lesson {index + 1}</p>
            <h2>
              <Link href={getLessonHref(track.slug, lesson.slug)}>{lesson.title}</Link>
            </h2>
            <p>{lesson.summary}</p>
            <div className={styles.metaRow}>
              <span>{lesson.time}</span>
              <span>{lesson.difficulty}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export function ConnectionsHub({ lessons }: { lessons: LessonMeta[] }) {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Where The Subjects Meet</p>
        <h1>Connections</h1>
        <p className={styles.strapline}>
          These lessons show how local change and transformation work together in practice.
        </p>
        <p className={styles.summary}>
          If calculus helps you ask how a system changes, and linear algebra helps you describe directions and transformations, the bridge lessons show how those tools cooperate in the real world.
        </p>
      </section>
      <section className={styles.catalog}>
        {lessons.map((lesson) => (
          <article className={styles.catalogCard} key={lesson.slug}>
            <h2>
              <Link href={`/connections/${lesson.slug}`}>{lesson.title}</Link>
            </h2>
            <p>{lesson.summary}</p>
            <div className={styles.metaRow}>
              <span>{lesson.time}</span>
              <span>{lesson.difficulty}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
