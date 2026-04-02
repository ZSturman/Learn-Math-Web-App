import type { GlossaryTerm } from "@/lib/types";

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "function",
    term: "Function",
    plainEnglish: "A rule that connects one quantity to another.",
    beforeNotation:
      "Think of it as a dependable machine: put something in, and it gives you a matching output.",
    afterNotation:
      "You might see it written as f(x), which simply means 'the output of the function when the input is x.'",
    gentleReminder: "The notation is just a label. The real idea is the relationship.",
    relatedLessons: [
      { label: "Quantities and relationships", href: "/learn/foundations/quantities-and-relationships" },
      { label: "Change and slope", href: "/learn/calculus/change-and-slope" },
    ],
  },
  {
    slug: "graph",
    term: "Graph",
    plainEnglish: "A picture of how one quantity changes as another changes.",
    beforeNotation:
      "A graph is a story on a coordinate plane, not a decoration after the math is done.",
    afterNotation:
      "Each point on the graph represents one input-output pair like (x, y).",
    gentleReminder: "You are not reading a shape. You are reading a relationship.",
    relatedLessons: [
      { label: "Graphs as stories", href: "/learn/foundations/graphs-as-stories" },
      { label: "Derivative as how fast right now", href: "/learn/calculus/derivative-as-how-fast-right-now" },
    ],
  },
  {
    slug: "coordinate",
    term: "Coordinate",
    plainEnglish: "A way to describe where something is using numbers.",
    beforeNotation:
      "Coordinates are labels we choose, not the object itself. They are a language for location.",
    afterNotation:
      "In 2D, coordinates are often written as (x, y).",
    gentleReminder: "Changing coordinates can change the description without changing the thing being described.",
    relatedLessons: [
      { label: "Position, direction, and representation", href: "/learn/foundations/position-direction-and-representation" },
      { label: "Vectors and coordinates", href: "/learn/linear-algebra/vectors-and-coordinates" },
    ],
  },
  {
    slug: "vector",
    term: "Vector",
    plainEnglish: "A quantity with size and direction.",
    beforeNotation:
      "A vector can represent movement, force, preference, or any 'go this much in this direction' idea.",
    afterNotation:
      "A vector in 2D is often written as an arrow or a column like [x, y].",
    gentleReminder: "A vector is the movement itself, not the place where the arrow starts.",
    relatedLessons: [
      { label: "Vectors and coordinates", href: "/learn/linear-algebra/vectors-and-coordinates" },
      { label: "Combining and scaling vectors", href: "/learn/linear-algebra/combining-and-scaling-vectors" },
    ],
  },
  {
    slug: "slope",
    term: "Slope",
    plainEnglish: "How much output changes when input changes.",
    beforeNotation:
      "Slope answers 'how steeply is this relationship changing?'",
    afterNotation:
      "For a straight line, slope is often written as rise over run, or Δy / Δx.",
    gentleReminder: "Slope can be positive, negative, zero, or changing itself.",
    relatedLessons: [
      { label: "Change and slope", href: "/learn/calculus/change-and-slope" },
      { label: "Derivative as how fast right now", href: "/learn/calculus/derivative-as-how-fast-right-now" },
    ],
  },
  {
    slug: "derivative",
    term: "Derivative",
    plainEnglish: "A way to describe how fast something is changing right now.",
    beforeNotation:
      "It turns the idea of 'instantaneous speed' into something we can reason about carefully.",
    afterNotation:
      "You may see it written as f'(x) or dy/dx.",
    gentleReminder: "A derivative is about local behavior at a point, not the whole graph at once.",
    relatedLessons: [
      { label: "Derivative as how fast right now", href: "/learn/calculus/derivative-as-how-fast-right-now" },
      { label: "Approximation and optimization", href: "/learn/calculus/approximation-and-optimization" },
    ],
  },
  {
    slug: "integral",
    term: "Integral",
    plainEnglish: "A way to describe total buildup from many tiny pieces.",
    beforeNotation:
      "If a derivative is about rate, an integral is about the total that rate creates over time or space.",
    afterNotation:
      "You may see it written with an elongated S shape: ∫.",
    gentleReminder: "An integral is not just area. Area is one especially helpful picture for accumulation.",
    relatedLessons: [
      { label: "Accumulation and integrals", href: "/learn/calculus/accumulation-and-integrals" },
      { label: "Why derivatives and integrals are connected", href: "/learn/calculus/why-derivatives-and-integrals-are-connected" },
    ],
  },
  {
    slug: "exponential-growth",
    term: "Exponential growth",
    plainEnglish: "Growth where the amount you already have affects how fast you keep growing.",
    beforeNotation:
      "The bigger it gets, the more there is available to grow from.",
    afterNotation:
      "A common model looks like y = Ae^(kt).",
    gentleReminder: "Exponential growth feels slow at first and then suddenly dramatic.",
    relatedLessons: [
      { label: "Exponential growth, decay, and e", href: "/learn/calculus/exponential-growth-decay-and-e" },
      { label: "Optimization and learning", href: "/connections/optimization-and-learning" },
    ],
  },
  {
    slug: "approximation",
    term: "Approximation",
    plainEnglish: "A simpler view that is close enough to be useful nearby.",
    beforeNotation:
      "Instead of understanding a whole complicated shape at once, we zoom in and use a simpler local picture.",
    afterNotation:
      "A tangent line or local linear model is a common approximation.",
    gentleReminder: "Useful does not mean perfect. Approximation is about scope.",
    relatedLessons: [
      { label: "Approximation and optimization", href: "/learn/calculus/approximation-and-optimization" },
      { label: "Local linear view", href: "/connections/local-linear-view" },
    ],
  },
  {
    slug: "optimization",
    term: "Optimization",
    plainEnglish: "Trying to choose the best option according to a goal.",
    beforeNotation:
      "Optimization asks how to improve, not only how to calculate.",
    afterNotation:
      "In math, we often optimize a function by looking for where changes flatten out or point downhill.",
    gentleReminder: "Best depends on the goal. Optimization is always goal-shaped.",
    relatedLessons: [
      { label: "Approximation and optimization", href: "/learn/calculus/approximation-and-optimization" },
      { label: "Optimization and learning", href: "/connections/optimization-and-learning" },
    ],
  },
  {
    slug: "dot-product",
    term: "Dot product",
    plainEnglish: "A measure of how aligned two vectors are.",
    beforeNotation:
      "It compares direction and size at the same time, which makes it useful for similarity and projection.",
    afterNotation:
      "For vectors a and b, you often see a · b.",
    gentleReminder: "A large dot product does not only mean 'big vectors.' It often means 'big and pointing together.'",
    relatedLessons: [
      { label: "Dot product as alignment and projection", href: "/learn/linear-algebra/dot-product-as-alignment-and-projection" },
      { label: "Optimization and learning", href: "/connections/optimization-and-learning" },
    ],
  },
  {
    slug: "matrix",
    term: "Matrix",
    plainEnglish: "A rule for transforming vectors.",
    beforeNotation:
      "Instead of thinking of a matrix as a box of numbers, think of it as an action applied to space.",
    afterNotation:
      "A matrix is often written as a rectangular array of numbers.",
    gentleReminder: "The numbers matter because of what they do, not because they sit in a rectangle.",
    relatedLessons: [
      { label: "Matrices as transformations", href: "/learn/linear-algebra/matrices-as-transformations" },
      { label: "Composing transformations", href: "/learn/linear-algebra/composing-transformations" },
    ],
  },
  {
    slug: "basis",
    term: "Basis",
    plainEnglish: "A set of building directions that can describe everything in a space.",
    beforeNotation:
      "A basis is a chosen language for describing movement or position.",
    afterNotation:
      "In 2D, the standard basis is often the pair (1, 0) and (0, 1).",
    gentleReminder: "Changing basis changes the description, not the underlying space.",
    relatedLessons: [
      { label: "Systems, basis, independence, and stable directions", href: "/learn/linear-algebra/systems-basis-independence-and-stable-directions" },
      { label: "Local linear view", href: "/connections/local-linear-view" },
    ],
  },
  {
    slug: "eigenvector",
    term: "Eigenvector",
    plainEnglish: "A direction that stays on its own line when a transformation acts.",
    beforeNotation:
      "The transformation may stretch or flip it, but it does not steer it somewhere totally new.",
    afterNotation:
      "If Av = λv, then v is an eigenvector and λ is the matching eigenvalue.",
    gentleReminder: "Stable direction does not mean unchanged size. It means unchanged direction line.",
    relatedLessons: [
      { label: "Systems, basis, independence, and stable directions", href: "/learn/linear-algebra/systems-basis-independence-and-stable-directions" },
      { label: "Graphics, simulation, and dynamical systems", href: "/connections/graphics-simulation-and-dynamical-systems" },
    ],
  },
  {
    slug: "gradient",
    term: "Gradient",
    plainEnglish: "A vector pointing in the direction of fastest increase.",
    beforeNotation:
      "It is the multi-direction version of 'how fast right now.'",
    afterNotation:
      "The gradient of a function f is often written as ∇f.",
    gentleReminder: "A gradient is about local change in many directions at once.",
    relatedLessons: [
      { label: "Local linear view", href: "/connections/local-linear-view" },
      { label: "Optimization and learning", href: "/connections/optimization-and-learning" },
    ],
  },
];
