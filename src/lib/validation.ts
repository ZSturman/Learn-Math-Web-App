import { getAllLessons, getGlossaryTerms, getRoadmapNodes, getTracks } from "@/lib/content";
import type { CheckId, InteractiveId } from "@/lib/types";

const validInteractiveIds = new Set<InteractiveId>([
  "function-machine",
  "graph-story",
  "vector-playground",
  "secant-slope",
  "derivative-viewer",
  "accumulation-builder",
  "rate-area-link",
  "growth-tuner",
  "optimization-explorer",
  "vector-operations",
  "dot-product",
  "matrix-transform",
  "transform-composer",
  "basis-eigen",
  "local-linear-view",
  "gradient-fit",
  "dynamics-sandbox",
]);

const validCheckIds = new Set<CheckId>([
  "graph-story-match",
  "slope-sign-check",
  "accumulation-choice",
  "vector-sum-check",
  "dot-product-sign-check",
  "matrix-action-check",
  "stable-direction-check",
]);

export function validateCurriculum() {
  const lessons = getAllLessons();
  const lessonIds = new Set(lessons.map((lesson) => `${lesson.track}:${lesson.slug}`));
  const glossaryIds = new Set(getGlossaryTerms().map((term) => term.slug));
  const trackIds = new Set(getTracks().map((track) => track.slug));

  for (const lesson of lessons) {
    if (lesson.track !== "connections" && !trackIds.has(lesson.track)) {
      throw new Error(`Unknown track: ${lesson.track}`);
    }

    if (!lesson.blocks.some((block) => block.type === "exampleGroup")) {
      throw new Error(`Lesson ${lesson.slug} is missing a real-life example block`);
    }

    for (const prerequisite of lesson.prerequisites) {
      if (!lessonIds.has(prerequisite)) {
        throw new Error(`Lesson ${lesson.slug} has unknown prerequisite ${prerequisite}`);
      }
    }

    for (const next of lesson.nextLessons) {
      if (!lessonIds.has(next)) {
        throw new Error(`Lesson ${lesson.slug} points to missing next lesson ${next}`);
      }
    }

    for (const term of lesson.glossaryTerms) {
      if (!glossaryIds.has(term)) {
        throw new Error(`Lesson ${lesson.slug} references missing glossary term ${term}`);
      }
    }

    for (const block of lesson.blocks) {
      if (block.type === "interactive" && !validInteractiveIds.has(block.interactiveId)) {
        throw new Error(`Lesson ${lesson.slug} uses unknown interactive ${block.interactiveId}`);
      }

      if (block.type === "check" && !validCheckIds.has(block.checkId)) {
        throw new Error(`Lesson ${lesson.slug} uses unknown check ${block.checkId}`);
      }
    }
  }

  const roadmapIds = new Set(getRoadmapNodes().map((node) => node.id));
  for (const node of getRoadmapNodes()) {
    for (const connection of node.connections) {
      if (!roadmapIds.has(connection)) {
        throw new Error(`Roadmap node ${node.id} links to missing node ${connection}`);
      }
    }
  }

  return true;
}
