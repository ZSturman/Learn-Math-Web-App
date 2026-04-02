export type TrackSlug = "foundations" | "calculus" | "linear-algebra";
export type SectionSlug = TrackSlug | "connections";

export type InteractiveId =
  | "function-machine"
  | "graph-story"
  | "vector-playground"
  | "secant-slope"
  | "derivative-viewer"
  | "accumulation-builder"
  | "rate-area-link"
  | "growth-tuner"
  | "optimization-explorer"
  | "vector-operations"
  | "dot-product"
  | "matrix-transform"
  | "transform-composer"
  | "basis-eigen"
  | "local-linear-view"
  | "gradient-fit"
  | "dynamics-sandbox";

export type CheckId =
  | "graph-story-match"
  | "slope-sign-check"
  | "accumulation-choice"
  | "vector-sum-check"
  | "dot-product-sign-check"
  | "matrix-action-check"
  | "stable-direction-check";

export interface LinkItem {
  label: string;
  href: string;
}

export interface RealLifeExample {
  title: string;
  summary: string;
  details: string[];
}

export interface IntroBlock {
  type: "intro";
  title: string;
  body: string[];
  support?: string;
}

export interface VisualBlock {
  type: "visual";
  title: string;
  body: string[];
  figureLabel: string;
  figureSummary: string;
}

export interface InteractiveBlock {
  type: "interactive";
  title: string;
  body: string[];
  interactiveId: InteractiveId;
}

export interface ExampleGroupBlock {
  type: "exampleGroup";
  title: string;
  intro: string;
  examples: RealLifeExample[];
}

export interface FormalPeekBlock {
  type: "formalPeek";
  title: string;
  body: string[];
  notation?: string[];
}

export interface ConfusionsBlock {
  type: "confusions";
  title: string;
  items: Array<{
    confusion: string;
    reassurance: string;
  }>;
}

export interface RecapBlock {
  type: "recap";
  title: string;
  mentalModel: string;
  bullets: string[];
}

export interface CheckBlock {
  type: "check";
  title: string;
  intro: string;
  checkId: CheckId;
}

export interface ConnectionBlock {
  type: "connection";
  title: string;
  body: string[];
  links: LinkItem[];
}

export type LessonBlock =
  | IntroBlock
  | VisualBlock
  | InteractiveBlock
  | ExampleGroupBlock
  | FormalPeekBlock
  | ConfusionsBlock
  | RecapBlock
  | CheckBlock
  | ConnectionBlock;

export interface LessonMeta {
  slug: string;
  track: SectionSlug;
  title: string;
  shortTitle: string;
  strapline: string;
  summary: string;
  whyItMatters: string;
  time: string;
  difficulty: "gentle start" | "steady build" | "stretch";
  prerequisites: string[];
  nextLessons: string[];
  glossaryTerms: string[];
  blocks: LessonBlock[];
}

export interface TrackMeta {
  slug: TrackSlug;
  title: string;
  eyebrow: string;
  description: string;
  learnerPromise: string;
  accent: "sand" | "blue" | "sage";
  recommendedOrder: string[];
  curiosityEntrances: string[];
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  plainEnglish: string;
  beforeNotation: string;
  afterNotation: string;
  gentleReminder: string;
  relatedLessons: LinkItem[];
}

export interface RoadmapNode {
  id: string;
  title: string;
  section: SectionSlug;
  href: string;
  kind: "hub" | "lesson";
  description: string;
  connections: string[];
  pathways: Array<"recommended" | "motion" | "graphics" | "data">;
}
