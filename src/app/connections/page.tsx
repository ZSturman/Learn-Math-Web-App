import { ConnectionsHub } from "@/components/lesson/LessonPage";
import { getConnectionLessons } from "@/lib/content";

export const metadata = {
  title: "Connections",
};

export default function ConnectionsPage() {
  return <ConnectionsHub lessons={getConnectionLessons()} />;
}
