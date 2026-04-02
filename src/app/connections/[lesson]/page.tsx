import { notFound } from "next/navigation";

import { LessonPage } from "@/components/lesson/LessonPage";
import { getConnectionLessons, getLesson } from "@/lib/content";

export function generateStaticParams() {
  return getConnectionLessons().map((lesson) => ({ lesson: lesson.slug }));
}

export default async function ConnectionLessonPage({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson } = await params;
  const item = getLesson("connections", lesson);

  if (!item) {
    notFound();
  }

  return <LessonPage lesson={item} />;
}
