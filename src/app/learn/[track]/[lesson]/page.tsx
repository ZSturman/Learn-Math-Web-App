import { notFound } from "next/navigation";

import { LessonPage } from "@/components/lesson/LessonPage";
import { getLesson, getTrackLessons, getTracks } from "@/lib/content";
import type { TrackSlug } from "@/lib/types";

export function generateStaticParams() {
  return getTracks().flatMap((track) =>
    getTrackLessons(track.slug).map((lesson) => ({
      track: track.slug,
      lesson: lesson.slug,
    })),
  );
}

export default async function LessonRoutePage({
  params,
}: {
  params: Promise<{ track: TrackSlug; lesson: string }>;
}) {
  const { track, lesson } = await params;
  const item = getLesson(track, lesson);

  if (!item) {
    notFound();
  }

  return <LessonPage lesson={item} />;
}
