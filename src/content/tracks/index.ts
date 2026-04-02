import type { TrackMeta } from "@/lib/types";

export const tracks: TrackMeta[] = [
  {
    slug: "foundations",
    title: "Foundations",
    eyebrow: "Shared Ground",
    description:
      "The quiet prep work that makes both calculus and linear algebra feel less mysterious.",
    learnerPromise:
      "You do not need to arrive feeling confident. These lessons build the basic language slowly, with plenty of visual grounding.",
    accent: "sand",
    recommendedOrder: [
      "quantities-and-relationships",
      "graphs-as-stories",
      "position-direction-and-representation",
    ],
    curiosityEntrances: ["motion", "graphics", "data"],
  },
  {
    slug: "calculus",
    title: "Calculus",
    eyebrow: "Change And Buildup",
    description:
      "A beginner-first path through rates, accumulation, growth, approximation, and useful tradeoffs.",
    learnerPromise:
      "We start with what changes mean in real life before we introduce the symbols mathematicians use to talk about them.",
    accent: "blue",
    recommendedOrder: [
      "change-and-slope",
      "derivative-as-how-fast-right-now",
      "accumulation-and-integrals",
      "why-derivatives-and-integrals-are-connected",
      "exponential-growth-decay-and-e",
      "approximation-and-optimization",
    ],
    curiosityEntrances: ["motion", "data"],
  },
  {
    slug: "linear-algebra",
    title: "Linear Algebra",
    eyebrow: "Movement And Transformation",
    description:
      "A visual path through vectors, alignment, transformations, systems, and stable directions.",
    learnerPromise:
      "This track treats equations as geometry and movement first, so matrices feel like actions instead of mysterious boxes.",
    accent: "sage",
    recommendedOrder: [
      "vectors-and-coordinates",
      "combining-and-scaling-vectors",
      "dot-product-as-alignment-and-projection",
      "matrices-as-transformations",
      "composing-transformations",
      "systems-basis-independence-and-stable-directions",
    ],
    curiosityEntrances: ["graphics", "data"],
  },
];
