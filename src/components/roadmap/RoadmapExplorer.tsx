"use client";

import { useMemo, useState } from "react";

import type { RoadmapNode, SectionSlug } from "@/lib/types";

import styles from "./RoadmapExplorer.module.css";

const sectionOrder: SectionSlug[] = ["foundations", "calculus", "linear-algebra", "connections"];
const filterOptions = [
  { id: "recommended", label: "Recommended path" },
  { id: "motion", label: "Motion and change" },
  { id: "graphics", label: "Space and graphics" },
  { id: "data", label: "Data and learning" },
] as const;

function sectionLabel(section: SectionSlug) {
  switch (section) {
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

export function RoadmapExplorer({ nodes }: { nodes: RoadmapNode[] }) {
  const [activePath, setActivePath] = useState<(typeof filterOptions)[number]["id"]>("recommended");

  const grouped = useMemo(() => {
    const visibleNodes = nodes.filter((node) => node.pathways.includes(activePath));

    return sectionOrder.map((section) => ({
      section,
      items: visibleNodes.filter((node) => node.section === section),
    }));
  }, [activePath, nodes]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.controls} role="group" aria-label="Roadmap filters">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            className={`${styles.filterButton} ${activePath === option.id ? styles.isActive : ""}`}
            onClick={() => setActivePath(option.id)}
            aria-pressed={activePath === option.id}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className={styles.columns}>
        {grouped.map(({ section, items }) => (
          <section className={styles.column} key={section}>
            <header className={styles.columnHeader}>
              <p>{sectionLabel(section)}</p>
            </header>
            <div className={styles.nodeStack}>
              {items.map((node) => (
                <a className={styles.node} href={node.href} key={node.id}>
                  <span className={styles.nodeKind}>{node.kind === "hub" ? "Hub" : "Lesson"}</span>
                  <strong>{node.title}</strong>
                  <span>{node.description}</span>
                  {node.connections.length ? (
                    <small>Connects to {node.connections.length} nearby ideas</small>
                  ) : (
                    <small>End of this branch for now</small>
                  )}
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
