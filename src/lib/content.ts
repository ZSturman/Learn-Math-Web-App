import { connectionLessons } from "@/content/tracks/connections";
import { calculusLessons } from "@/content/tracks/calculus";
import { foundationsLessons } from "@/content/tracks/foundations";
import { linearAlgebraLessons } from "@/content/tracks/linearAlgebra";
import { glossaryTerms } from "@/content/glossary";
import { roadmapNodes } from "@/content/roadmap";
import { tracks } from "@/content/tracks";
import type {
  GlossaryTerm,
  LessonMeta,
  RoadmapNode,
  SectionSlug,
  TrackMeta,
  TrackSlug,
} from "@/lib/types";

const lessonsByTrack = {
  foundations: foundationsLessons,
  calculus: calculusLessons,
  "linear-algebra": linearAlgebraLessons,
};

const lessonMap = new Map<string, LessonMeta>();

for (const lesson of [
  ...foundationsLessons,
  ...calculusLessons,
  ...linearAlgebraLessons,
  ...connectionLessons,
]) {
  lessonMap.set(getLessonId(lesson.track, lesson.slug), lesson);
}

export function getLessonId(track: SectionSlug, slug: string) {
  return `${track}:${slug}`;
}

export function getTracks(): TrackMeta[] {
  return tracks;
}

export function getTrack(slug: TrackSlug) {
  return tracks.find((track) => track.slug === slug);
}

export function getTrackLessons(track: TrackSlug) {
  return lessonsByTrack[track];
}

export function getConnectionLessons() {
  return connectionLessons;
}

export function getAllLessons() {
  return [
    ...foundationsLessons,
    ...calculusLessons,
    ...linearAlgebraLessons,
    ...connectionLessons,
  ];
}

export function getLesson(track: SectionSlug, slug: string) {
  return lessonMap.get(getLessonId(track, slug));
}

export function getRoadmapNodes(): RoadmapNode[] {
  return roadmapNodes;
}

export function getGlossaryTerms(): GlossaryTerm[] {
  return glossaryTerms;
}

export function getGlossaryTerm(slug: string) {
  return glossaryTerms.find((term) => term.slug === slug);
}

export function getLessonHref(track: SectionSlug, slug: string) {
  return track === "connections"
    ? `/connections/${slug}`
    : `/learn/${track}/${slug}`;
}

export function getTrackHref(track: TrackSlug) {
  return `/learn/${track}`;
}
