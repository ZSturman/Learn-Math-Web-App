import type { LessonMeta } from "@/lib/types";

const foundation = "foundations";

export const foundationsLessons: LessonMeta[] = [
  {
    slug: "quantities-and-relationships",
    track: foundation,
    title: "Quantities and relationships",
    shortTitle: "Relationships",
    strapline: "Math becomes gentler when it starts with connected quantities instead of isolated symbols.",
    summary:
      "Learn to see math as a way of describing how one thing depends on another: distance on time, cost on quantity, temperature on location.",
    whyItMatters:
      "Both calculus and linear algebra become friendlier once you stop asking 'what is this symbol?' and start asking 'what changes with what?'",
    time: "8 min",
    difficulty: "gentle start",
    prerequisites: [],
    nextLessons: ["foundations:graphs-as-stories", "calculus:change-and-slope", "linear-algebra:vectors-and-coordinates"],
    glossaryTerms: ["function", "graph"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "A lot of beginner frustration comes from meeting notation before meaning. This lesson flips that around.",
          "We will treat math as a language for relationships: if one thing changes, what tends to happen to another thing?",
        ],
        support: "If math has felt like a pile of rules before, that is not a personal failure. Many people were simply introduced to the language before the ideas.",
      },
      {
        type: "visual",
        title: "Plain-English picture",
        body: [
          "Imagine a dimmer switch and a lamp. As the switch moves up, the room gets brighter. That is already a mathematical relationship.",
          "The point is not the exact numbers yet. The point is that one quantity helps explain another.",
        ],
        figureLabel: "A dimmer switch rising while a lamp gets brighter.",
        figureSummary: "One input quantity changes, and an output quantity responds in a consistent way.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Use the function machine to see how a simple rule transforms different inputs.",
          "Notice that a rule can feel understandable even before you write it in symbolic form.",
        ],
        interactiveId: "function-machine",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Open any example you want. Skip them if the main idea already feels clear.",
        examples: [
          {
            title: "Budgeting",
            summary: "The more hours you work, the more pay you earn.",
            details: [
              "Hours and pay are different quantities, but they are linked.",
              "Once you see the link, questions like 'what if I work two more hours?' become easier to reason about.",
            ],
          },
          {
            title: "Phone battery",
            summary: "As screen brightness rises, battery drain usually rises too.",
            details: [
              "You do not need a perfect formula to understand the relationship.",
              "Math often begins with noticing the shape of dependence before pinning down the exact rule.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Mathematicians often name a relationship with a function symbol such as f.",
          "If x is the input and y is the output, you may see y = f(x). That line is not trying to intimidate you. It is just a compact label for a relationship.",
        ],
        notation: ["Input: x", "Output: y", "Relationship: y = f(x)"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Do I need to know the formula before I understand the relationship?",
            reassurance: "No. Often the healthiest first step is naming what depends on what and in which direction the dependence goes.",
          },
          {
            confusion: "Is every relationship perfectly neat?",
            reassurance: "Also no. Real life is noisy. Math helps us model the useful pattern inside that mess.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A function is a dependable relationship, not a scary incantation.",
        bullets: [
          "Start by naming the connected quantities.",
          "Ask what changes when something else changes.",
          "Notation comes later as a shorthand for the idea.",
        ],
      },
      {
        type: "connection",
        title: "Where this goes next",
        body: [
          "Calculus asks how relationships change.",
          "Linear algebra asks how positions, directions, and transformations can be described cleanly.",
        ],
        links: [
          { label: "Continue to graphs as stories", href: "/learn/foundations/graphs-as-stories" },
          { label: "Jump to vectors and coordinates", href: "/learn/linear-algebra/vectors-and-coordinates" },
        ],
      },
    ],
  },
  {
    slug: "graphs-as-stories",
    track: foundation,
    title: "Graphs as stories",
    shortTitle: "Graphs as stories",
    strapline: "A graph is a story about how two quantities move together.",
    summary:
      "Read graphs as stories about increase, decrease, flat stretches, and sudden shifts rather than as decoration around equations.",
    whyItMatters:
      "Calculus depends on reading graphs of change, and data-heavy linear algebra applications often start with the same visual instincts.",
    time: "9 min",
    difficulty: "gentle start",
    prerequisites: ["foundations:quantities-and-relationships"],
    nextLessons: ["foundations:position-direction-and-representation", "calculus:change-and-slope", "calculus:accumulation-and-integrals"],
    glossaryTerms: ["graph", "slope"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "A graph lets you see a relationship all at once. It can show speeding up, slowing down, flattening out, or reversing direction.",
          "That makes graphs one of the best bridges from plain English intuition into calculus.",
        ],
      },
      {
        type: "visual",
        title: "See the story, not just the line",
        body: [
          "If a graph rises steadily, the output is increasing at a steady pace.",
          "If it rises and then flattens, the output is still growing but more slowly. If it falls, the output is shrinking.",
        ],
        figureLabel: "Three simple graphs: rising, flattening, and falling.",
        figureSummary: "Different shapes tell different stories about change.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Match simple graph shapes to everyday stories such as 'walking away from home' or 'cooling down after exercise.'",
          "Try narrating the graph out loud in plain English first.",
        ],
        interactiveId: "graph-story",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These are optional on purpose. Use them if you want more grounding.",
        examples: [
          {
            title: "Motion",
            summary: "A distance-time graph tells the story of how far you are from a starting point as time passes.",
            details: [
              "A flat segment means you stopped moving.",
              "A steeper segment means distance is increasing faster than before.",
            ],
          },
          {
            title: "Population growth",
            summary: "A population graph can reveal slow growth, rapid growth, or leveling off when space runs out.",
            details: [
              "The graph shape says more than any single number could.",
              "Later, calculus will help explain those shapes more precisely.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Each point on a graph stands for an input-output pair.",
          "The horizontal axis often shows the input and the vertical axis shows the output, but those letters are just labels for the story you are telling.",
        ],
        notation: ["Point on a graph: (input, output)", "Flat graph: output is not changing", "Rising graph: output is increasing"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does a graph show an object moving through space?",
            reassurance: "Sometimes, but not always. A graph shows how two quantities are related. The picture represents a relationship, not necessarily a path in physical space.",
          },
          {
            confusion: "Do I need to memorize shapes?",
            reassurance: "Better to describe what a shape means. Memorizing without meaning tends to disappear quickly.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Pick the story that best matches each graph. This is for intuition, not grading.",
        checkId: "graph-story-match",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A graph is a story panel for a relationship.",
        bullets: [
          "Rising, falling, and flat all mean something about change.",
          "The shape matters because it describes behavior over time or input.",
          "Narrate the graph in plain English before reaching for formulas.",
        ],
      },
    ],
  },
  {
    slug: "position-direction-and-representation",
    track: foundation,
    title: "Position, direction, and representation",
    shortTitle: "Position and representation",
    strapline: "Coordinates are descriptions we choose. They are not the thing itself.",
    summary:
      "Build the mental distinction between a location, a movement, and the coordinate language used to describe them.",
    whyItMatters:
      "This idea protects beginners from a major linear algebra bottleneck: confusing the symbol with the underlying geometric idea.",
    time: "9 min",
    difficulty: "gentle start",
    prerequisites: ["foundations:quantities-and-relationships", "foundations:graphs-as-stories"],
    nextLessons: ["linear-algebra:vectors-and-coordinates", "linear-algebra:matrices-as-transformations"],
    glossaryTerms: ["coordinate", "vector"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "A map location and the sentence used to describe it are not the same thing. Coordinates work the same way.",
          "Once that clicks, vectors and basis choices stop feeling arbitrary.",
        ],
        support: "If coordinates have felt slippery before, this distinction is often the missing piece.",
      },
      {
        type: "visual",
        title: "Three different ideas",
        body: [
          "A point says where something is.",
          "A vector says how to move. Coordinates are the labels we use to describe either one in a chosen system.",
        ],
        figureLabel: "A point on a grid and a separate arrow showing movement.",
        figureSummary: "Position, movement, and description are connected but not identical ideas.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Use the component and arrow-base sliders to move an arrow around the plane and watch how its coordinates change while the idea of the movement stays the same.",
          "Try changing its starting point to feel the difference between an arrow-as-movement and a point-as-location.",
        ],
        interactiveId: "vector-playground",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Use these if you want the concept grounded outside the grid.",
        examples: [
          {
            title: "Navigation",
            summary: "Your location on a map is different from the direction you need to walk next.",
            details: [
              "A point can mark where you are right now.",
              "A vector can describe 'go three blocks east and one block north.'",
            ],
          },
          {
            title: "2D game movement",
            summary: "A character can stand somewhere and also have a movement command at the same time.",
            details: [
              "Position answers 'where is the character?'",
              "Velocity or movement vector answers 'how is the character trying to move?'",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "A point in the plane might be described by coordinates like (3, 2).",
          "A vector might be described with the same pair of numbers, but now the numbers describe movement: three units across and two units up.",
        ],
        notation: ["Point: location on the plane", "Vector: directed movement", "Coordinates: chosen labels"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "If points and vectors can both use pairs like (3, 2), how are they different?",
            reassurance: "The numbers look similar, but the meaning depends on the role they play. One is a place; the other is a movement.",
          },
          {
            confusion: "Are coordinates natural or permanent?",
            reassurance: "No. Coordinates are a chosen language. A different basis can describe the same thing differently.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Coordinates are labels; geometry is the thing being labeled.",
        bullets: [
          "A point tells you where.",
          "A vector tells you how to move.",
          "Coordinates describe either one using a chosen system.",
        ],
      },
      {
        type: "connection",
        title: "Where this goes next",
        body: [
          "Linear algebra builds directly on these ideas.",
          "Later, calculus will also use local arrows of change, especially in multi-variable settings.",
        ],
        links: [
          { label: "Continue to vectors and coordinates", href: "/learn/linear-algebra/vectors-and-coordinates" },
          { label: "Preview local linear view", href: "/connections/local-linear-view" },
        ],
      },
    ],
  },
];
