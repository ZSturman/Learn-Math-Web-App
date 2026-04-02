import type { LessonMeta } from "@/lib/types";

const connections = "connections";

export const connectionLessons: LessonMeta[] = [
  {
    slug: "local-linear-view",
    track: connections,
    title: "Local linear view",
    shortTitle: "Local linear view",
    strapline: "Calculus and linear algebra meet when a complicated system behaves almost linearly nearby.",
    summary:
      "See how derivatives create local linear approximations and how linear algebra gives the language for those approximations in many directions.",
    whyItMatters:
      "This is one of the deepest and most useful bridges in modern math, graphics, optimization, and scientific modeling.",
    time: "11 min",
    difficulty: "stretch",
    prerequisites: [
      "calculus:approximation-and-optimization",
      "linear-algebra:matrices-as-transformations",
      "linear-algebra:systems-basis-independence-and-stable-directions",
    ],
    nextLessons: ["connections:optimization-and-learning", "connections:graphics-simulation-and-dynamical-systems"],
    glossaryTerms: ["approximation", "gradient", "basis"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "Real systems are often curved or complicated overall, but near one point they can be approximated by a simpler linear rule.",
          "Calculus tells us that a local approximation exists. Linear algebra gives us the tools to describe and use it.",
        ],
      },
      {
        type: "visual",
        title: "Zoom in until linear behavior appears",
        body: [
          "A curved function can look almost like a straight line when you zoom in around a point.",
          "In several directions at once, that local straightening becomes a linear map. This is where derivatives and matrices begin to feel like close relatives.",
        ],
        figureLabel: "A curved surface with a flat tangent patch placed against it.",
        figureSummary: "Local behavior can often be approximated by a linear map.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Move around a nonlinear shape and compare it to its local linear approximation.",
          "Notice that the approximation is trustworthy nearby and less trustworthy farther away.",
        ],
        interactiveId: "local-linear-view",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These examples are optional, but they show why this bridge matters.",
        examples: [
          {
            title: "Map navigation",
            summary: "A whole planet is curved, yet a small local map can be treated as almost flat.",
            details: [
              "That local-flatness idea is the geometric cousin of local linear approximation.",
              "You simplify the nearby behavior enough to reason effectively.",
            ],
          },
          {
            title: "Robot control",
            summary: "A complex physical system can often be approximated locally to choose a small safe control action.",
            details: [
              "The local linear model is rarely perfect globally.",
              "But near the current state, it can be just right for a useful next step.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "In one variable, the derivative supplies a tangent-line approximation.",
          "In several variables, derivatives collect into a matrix-like object that acts as the local linear map.",
        ],
        notation: ["1D local model: f(a) + f'(a)(x - a)", "Multi-direction local change is encoded by derivatives in each direction"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "If the world is nonlinear, why trust linear models at all?",
            reassurance: "Because local approximation is about scope. Nearby, a simpler model can be both accurate enough and much easier to reason with.",
          },
          {
            confusion: "Is this the same as saying everything is secretly linear?",
            reassurance: "No. The claim is local, not global. Linear algebra is powerful partly because many nonlinear systems still look linear in a small neighborhood.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Derivatives provide local change information, and linear algebra packages that information into usable local maps.",
        bullets: [
          "Complicated systems can behave simply nearby.",
          "Local linear views are approximation tools, not global truth.",
          "This bridge powers modern applied math.",
        ],
      },
    ],
  },
  {
    slug: "optimization-and-learning",
    track: connections,
    title: "Optimization and learning",
    shortTitle: "Optimization and learning",
    strapline: "Learning systems improve by taking many small steps guided by local change.",
    summary:
      "Connect gradients, dot products, and optimization intuition to beginner-safe explanations of machine learning and model fitting.",
    whyItMatters:
      "This is where calculus and linear algebra begin to show up in a technology story many learners already care about.",
    time: "11 min",
    difficulty: "stretch",
    prerequisites: [
      "calculus:approximation-and-optimization",
      "linear-algebra:dot-product-as-alignment-and-projection",
      "connections:local-linear-view",
    ],
    nextLessons: ["connections:graphics-simulation-and-dynamical-systems"],
    glossaryTerms: ["gradient", "optimization", "dot-product"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "When a model makes mistakes, we want a gentle signal that says how to adjust it. Calculus gives that local improvement signal, and linear algebra gives a language for parameters, directions, and similarity.",
          "This does not require mystery. At heart, it is repeated improvement guided by local feedback.",
        ],
      },
      {
        type: "visual",
        title: "Downhill improvement",
        body: [
          "Imagine standing on a landscape where height means error. To improve, you step downhill.",
          "The gradient points uphill fastest, so stepping in the opposite direction reduces error most quickly nearby.",
        ],
        figureLabel: "A contour map with arrows pointing uphill and a path stepping downhill.",
        figureSummary: "Optimization can be seen as a sequence of local downhill moves on an error landscape.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Adjust a simple line-fitting model and watch the error landscape respond.",
          "Then follow the suggested improvement direction and see how repeated small steps reduce the mismatch.",
        ],
        interactiveId: "gradient-fit",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These are optional if you want the machine-learning connection to feel less abstract.",
        examples: [
          {
            title: "Fitting a line to data",
            summary: "A model line can tilt and shift until it matches the data more closely.",
            details: [
              "Each small adjustment changes the error.",
              "Calculus tells you how error responds locally; linear algebra helps describe the parameter directions being adjusted.",
            ],
          },
          {
            title: "Recommendation similarity",
            summary: "Items and users can be represented with vectors, and similarity can be measured using alignment.",
            details: [
              "Dot products help estimate similarity.",
              "Optimization then tunes the representation so useful similarities are emphasized.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "A gradient collects partial derivatives, one for each adjustable direction.",
          "Gradient descent updates parameters by stepping opposite the gradient, often with a chosen step size.",
        ],
        notation: ["Gradient: vector of partial derivatives", "Update idea: new parameters = old parameters - step size * gradient"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does optimization always find the perfect answer?",
            reassurance: "Not always. Sometimes it finds a very good answer, sometimes it gets stuck, and sometimes the landscape is messy. The intuition is still useful.",
          },
          {
            confusion: "Is machine learning just calculus and linear algebra?",
            reassurance: "Those are major foundations, but there is also data, computation, statistics, design choices, and domain knowledge layered on top.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Learning is often repeated local improvement in a parameter space.",
        bullets: [
          "Gradients point toward fastest local increase.",
          "Stepping the other way helps reduce error.",
          "Linear algebra organizes the parameter directions and similarity structure.",
        ],
      },
    ],
  },
  {
    slug: "graphics-simulation-and-dynamical-systems",
    track: connections,
    title: "Graphics, simulation, and dynamical systems",
    shortTitle: "Graphics and dynamics",
    strapline: "Many moving systems combine local change with repeated transformation.",
    summary:
      "Tie together transformations, rates of change, stable directions, and simulation intuition through beginner-safe examples from graphics and dynamics.",
    whyItMatters:
      "This lesson helps learners see both subjects as living tools for understanding moving, changing systems.",
    time: "11 min",
    difficulty: "stretch",
    prerequisites: [
      "linear-algebra:composing-transformations",
      "linear-algebra:systems-basis-independence-and-stable-directions",
      "connections:local-linear-view",
    ],
    nextLessons: [],
    glossaryTerms: ["matrix", "eigenvector", "derivative"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "A simulation often updates a system again and again: move a little, rotate a little, damp a little, repeat.",
          "That repeated-update world is exactly where calculus and linear algebra naturally cooperate.",
        ],
      },
      {
        type: "visual",
        title: "Repeated change shapes behavior",
        body: [
          "A transformation can move the state of a system from one step to the next. A derivative can describe how the state is changing right now.",
          "Together they help explain or approximate motion, stability, vibration, and long-run behavior.",
        ],
        figureLabel: "A moving particle trail with local direction arrows and repeated transform frames.",
        figureSummary: "Dynamics emerges from repeated local changes and transformations over time.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Change a simple transformation-and-update rule and watch how the path evolves.",
          "Try creating spirals, settling behavior, and runaway motion by adjusting the parameters.",
        ],
        interactiveId: "dynamics-sandbox",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These are optional if you want to see where the ideas show up in practice.",
        examples: [
          {
            title: "Graphics and animation",
            summary: "Objects are transformed repeatedly across frames while velocities and accelerations update over time.",
            details: [
              "Matrices handle the transformations.",
              "Calculus-style rate thinking handles smooth motion and physically motivated updates.",
            ],
          },
          {
            title: "Population or ecosystem models",
            summary: "The current state affects the next state, sometimes with stable and unstable modes.",
            details: [
              "Stable directions help explain dominant patterns.",
              "Local rates help explain how fast changes unfold near the current state.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Discrete systems often use repeated matrix-like updates from one step to the next.",
          "Continuous systems often use differential equations for local change, with linear approximations used around interesting states.",
        ],
        notation: ["Discrete update idea: next state = transformation(current state)", "Continuous update idea: derivative describes local change"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Do I need advanced physics to understand dynamical systems?",
            reassurance: "No. The beginner-safe core is simpler: a current state, a rule for change, and repeated updates that create recognizable behavior.",
          },
          {
            confusion: "Why are eigenvectors relevant here again?",
            reassurance: "Because repeated transformations often amplify or suppress certain directions more cleanly than others. Stable directions help reveal the long-run structure.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Dynamics is what happens when transformation and change keep talking to each other over time.",
        bullets: [
          "Linear algebra handles structured transformations.",
          "Calculus handles local rates of change.",
          "Together they help us understand motion, stability, and simulation.",
        ],
      },
    ],
  },
];
