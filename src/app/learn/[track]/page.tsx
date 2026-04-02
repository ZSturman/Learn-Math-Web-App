import { notFound } from "next/navigation";

import { TrackHub } from "@/components/lesson/LessonPage";
import { getTrack, getTrackLessons, getTracks } from "@/lib/content";
import type { TrackSlug } from "@/lib/types";

export function generateStaticParams() {
  return getTracks().map((track) => ({ track: track.slug }));
}

export default async function TrackPage({ params }: { params: Promise<{ track: TrackSlug }> }) {
  const { track } = await params;
  const trackMeta = getTrack(track);

  if (!trackMeta) {
    notFound();
  }

  return <TrackHub lessons={getTrackLessons(track)} track={trackMeta} />;
}
