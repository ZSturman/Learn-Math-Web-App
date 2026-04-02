import { RoadmapExplorer } from "@/components/roadmap/RoadmapExplorer";
import { getRoadmapNodes } from "@/lib/content";

import styles from "../appPages.module.css";

export const metadata = {
  title: "Math Atlas roadmap",
};

export default function RoadmapPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className="section-label">Roadmap and concept map</p>
          <h1>See the whole learning path before you step into it.</h1>
          <p>
            The recommended route starts with foundations, then moves through calculus, linear algebra, and finally the bridge lessons. You can also filter the map by curiosity path.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <RoadmapExplorer nodes={getRoadmapNodes()} />
      </section>
    </div>
  );
}
