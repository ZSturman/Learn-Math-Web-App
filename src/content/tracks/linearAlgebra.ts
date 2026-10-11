import type { LessonMeta } from "@/lib/types";

const linearAlgebra = "linear-algebra";

export const linearAlgebraLessons: LessonMeta[] = [
  {
    slug: "vectors-and-coordinates",
    track: linearAlgebra,
    title: "Vectors and coordinates",
    shortTitle: "Vectors",
    strapline: "A vector is best understood as movement or directed quantity, not as a frozen list of numbers.",
    summary:
      "Build an intuitive picture of vectors as arrows, moves, forces, or quantities with direction and magnitude.",
    whyItMatters:
      "Vectors are the atoms of linear algebra, graphics, and many data representations.",
    time: "8 min",
    difficulty: "gentle start",
    prerequisites: ["foundations:position-direction-and-representation"],
    nextLessons: ["linear-algebra:combining-and-scaling-vectors", "linear-algebra:matrices-as-transformations"],
    glossaryTerms: ["vector", "coordinate"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "When a game character moves, when wind pushes in a direction, or when a recommendation profile points toward certain tastes, vectors are a natural language for the situation.",
          "They capture not just how much, but how much in which direction.",
        ],
      },
      {
        type: "visual",
        title: "See vectors as moves",
        body: [
          "An arrow helps because it shows both length and direction at once.",
          "You can slide that arrow around without changing the movement it represents. That is why vectors are not tied to one starting point.",
        ],
        figureLabel: "The same arrow translated to different positions on a grid.",
        figureSummary: "Sliding an arrow does not change the vector's meaning as movement.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Use the horizontal and vertical component sliders and watch the vector's coordinates, length, and direction update together.",
          "Then move the base point to see that the same vector can be drawn in different places.",
        ],
        interactiveId: "vector-playground",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These are optional if you want a more grounded feel for vectors.",
        examples: [
          {
            title: "2D game movement",
            summary: "Pressing right and up together creates a diagonal movement vector.",
            details: [
              "The vector describes the movement command, not the character's absolute location.",
              "That distinction becomes very important once you begin combining vectors.",
            ],
          },
          {
            title: "Maps and navigation",
            summary: "A direction like 'go east 3 blocks and north 2 blocks' is naturally vector-shaped.",
            details: [
              "It describes a movement relative to where you already are.",
              "That makes vectors useful for route planning and motion planning.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "A 2D vector might be written as [x, y] or as a column vector.",
          "The numbers describe movement in the chosen coordinate directions, not an intrinsic essence of the vector.",
        ],
        notation: ["2D vector: [x, y]", "Magnitude: vector length", "Direction: where the vector points"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Is a vector the same thing as a point?",
            reassurance: "They can look similar in coordinates, but a point is a location and a vector is a movement or directed quantity.",
          },
          {
            confusion: "Does a vector need to start at the origin?",
            reassurance: "No. Drawing it at the origin is often convenient, but the movement it represents is what matters.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A vector is a move, push, or directed quantity.",
        bullets: [
          "Vectors carry direction and magnitude.",
          "Coordinates are one way to describe a vector.",
          "Sliding a vector does not change the movement it represents.",
        ],
      },
    ],
  },
  {
    slug: "combining-and-scaling-vectors",
    track: linearAlgebra,
    title: "Combining and scaling vectors",
    shortTitle: "Combine vectors",
    strapline: "Big movements can be built from simpler movements.",
    summary:
      "Learn vector addition as movement composition and scalar multiplication as stretching, shrinking, or reversing.",
    whyItMatters:
      "This is the practical grammar of vectors. It powers motion, forces, data directions, and basis ideas.",
    time: "9 min",
    difficulty: "gentle start",
    prerequisites: ["linear-algebra:vectors-and-coordinates"],
    nextLessons: ["linear-algebra:dot-product-as-alignment-and-projection", "linear-algebra:systems-basis-independence-and-stable-directions"],
    glossaryTerms: ["vector", "basis"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "If one vector means 'move right' and another means 'move up,' adding them gives a diagonal move.",
          "Scaling lets you say 'do more of this move' or 'reverse this move.'",
        ],
      },
      {
        type: "visual",
        title: "Head-to-tail intuition",
        body: [
          "Vector addition makes sense if you treat vectors as moves: do the first move, then do the second.",
          "Scaling changes the size of a move while keeping or reversing its direction.",
        ],
        figureLabel: "Two arrows shown head-to-tail with a resulting diagonal arrow.",
        figureSummary: "Adding vectors means combining moves; scaling changes how strongly a move is applied.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Adjust two vectors and combine them. Then scale one of them up, down, or negative.",
          "Watch how the result changes and try to predict it before the diagram updates.",
        ],
        interactiveId: "vector-operations",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Open any example that helps the idea click.",
        examples: [
          {
            title: "Wind and walking",
            summary: "Your actual motion can be the combination of your intended walking direction and a crosswind.",
            details: [
              "Each effect is a vector.",
              "The total motion is their vector sum.",
            ],
          },
          {
            title: "Game controller input",
            summary: "Pressing two directions at once combines them into one movement.",
            details: [
              "Half-pressing a joystick is like scaling a vector down.",
              "Moving the stick the opposite way is like multiplying by a negative value.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Vector addition adds matching coordinates in a chosen basis.",
          "Scalar multiplication multiplies every coordinate by the same number.",
        ],
        notation: ["[a, b] + [c, d] = [a + c, b + d]", "k[x, y] = [kx, ky]"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Why is coordinate-wise addition allowed?",
            reassurance: "Because the coordinates represent movement along basis directions. Adding coordinates means combining those component moves.",
          },
          {
            confusion: "Does scaling only make a vector longer?",
            reassurance: "No. A factor between 0 and 1 shrinks it, and a negative factor flips its direction.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Choose the vector that best matches the combined move before revealing the result.",
        checkId: "vector-sum-check",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Vectors behave like moveable building blocks for motion.",
        bullets: [
          "Add vectors to combine moves.",
          "Scale vectors to stretch, shrink, or reverse them.",
          "This is the first step toward basis and span.",
        ],
      },
    ],
  },
  {
    slug: "dot-product-as-alignment-and-projection",
    track: linearAlgebra,
    title: "Dot product as alignment and projection",
    shortTitle: "Dot product",
    strapline: "The dot product tells how much two directions agree.",
    summary:
      "Understand the dot product as a measure of alignment, similarity, and useful projection.",
    whyItMatters:
      "The dot product appears in geometry, graphics, recommendations, machine learning, and every situation where direction agreement matters.",
    time: "10 min",
    difficulty: "steady build",
    prerequisites: ["linear-algebra:combining-and-scaling-vectors"],
    nextLessons: ["linear-algebra:systems-basis-independence-and-stable-directions", "connections:optimization-and-learning"],
    glossaryTerms: ["dot-product", "vector"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "Two vectors can point together, sideways relative to each other, or against each other.",
          "The dot product turns that directional relationship into a useful number.",
        ],
      },
      {
        type: "visual",
        title: "Positive, zero, and negative alignment",
        body: [
          "If two vectors point mostly the same way, the dot product is positive.",
          "If they are perpendicular, it is zero. If they point mostly opposite ways, it is negative.",
        ],
        figureLabel: "Pairs of vectors showing acute, right, and obtuse angles.",
        figureSummary: "The sign of the dot product tracks directional agreement.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Rotate one vector and watch the dot product meter change from positive to zero to negative.",
          "Then project one vector onto the other to see why alignment and projection are closely connected.",
        ],
        interactiveId: "dot-product",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Open any example you want. They are optional.",
        examples: [
          {
            title: "Recommendation similarity",
            summary: "User preference vectors that point in similar directions have a larger positive dot product.",
            details: [
              "That makes the dot product a natural first similarity score.",
              "It is one reason linear algebra shows up in recommendation systems.",
            ],
          },
          {
            title: "Flashlight on a wall",
            summary: "A surface facing the light more directly receives more effective light.",
            details: [
              "The dot product captures how aligned the light direction is with the surface direction.",
              "Graphics engines use this constantly for shading.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Coordinate-wise, the dot product adds the products of matching entries.",
          "Geometrically, it is tied to lengths and the cosine of the angle between vectors, which is why alignment matters so much.",
        ],
        notation: ["a · b = a1b1 + a2b2 + ...", "Geometric view: |a||b|cos(theta)"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does a big dot product only mean strong alignment?",
            reassurance: "It means both alignment and some size. Long vectors pointing together can create a larger dot product than short ones.",
          },
          {
            confusion: "Why does zero mean perpendicular?",
            reassurance: "Because there is no component of one vector pointing along the other. Their directional overlap vanishes.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Estimate whether the dot product should be positive, near zero, or negative before checking.",
        checkId: "dot-product-sign-check",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "The dot product measures directional agreement.",
        bullets: [
          "Positive means pointing together.",
          "Zero means sideways relative to each other.",
          "Negative means pointing against each other.",
        ],
      },
    ],
  },
  {
    slug: "matrices-as-transformations",
    track: linearAlgebra,
    title: "Matrices as transformations",
    shortTitle: "Matrices",
    strapline: "A matrix is easiest to understand as an action on space.",
    summary:
      "Treat matrices as rules that rotate, stretch, shear, flip, or otherwise transform vectors and shapes.",
    whyItMatters:
      "This viewpoint makes graphics, simulation, systems, and many machine learning ideas far more intuitive.",
    time: "10 min",
    difficulty: "steady build",
    prerequisites: ["linear-algebra:vectors-and-coordinates"],
    nextLessons: ["linear-algebra:composing-transformations", "connections:graphics-simulation-and-dynamical-systems"],
    glossaryTerms: ["matrix", "vector"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "When you rotate a shape, stretch an image, or change coordinate emphasis, you are applying a transformation.",
          "Matrices are a compact way to describe those actions.",
        ],
      },
      {
        type: "visual",
        title: "See the grid move",
        body: [
          "A transformation does not just move one arrow. It reshapes the whole coordinate grid.",
          "Watching the grid move makes the meaning of the matrix entries far easier to feel.",
        ],
        figureLabel: "A square grid being stretched and sheared.",
        figureSummary: "Matrices act on all vectors at once by reshaping space.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Adjust the matrix entries and watch a grid, a square, and a sample vector transform together.",
          "Try to predict whether the matrix will stretch, flip, or shear before you see it happen.",
        ],
        interactiveId: "matrix-transform",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These examples are optional if you want practical grounding.",
        examples: [
          {
            title: "Image transformations",
            summary: "Scaling, shearing, and rotating pixel coordinates can warp an image.",
            details: [
              "Each pixel location is being transformed by the same rule.",
              "That shared rule is exactly what a matrix represents.",
            ],
          },
          {
            title: "Camera and graphics pipelines",
            summary: "3D scenes are repeatedly transformed so they can be displayed from the camera's point of view.",
            details: [
              "Matrices make these repeated geometric transformations efficient and composable.",
              "The same intuition starts here in 2D.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "A matrix acts on basis vectors, and that action determines what it does to every other vector.",
          "This is why columns of a matrix are so important: they show where the basis directions go.",
        ],
        notation: ["Matrix times vector: Av", "Columns describe transformed basis directions"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Why not just think of matrices as number tables?",
            reassurance: "Because the useful meaning comes from the action on vectors and space. The table is the representation; the transformation is the idea.",
          },
          {
            confusion: "Does every matrix preserve angles and lengths?",
            reassurance: "No. Some rotate, some stretch, some squash, some shear, and some do combinations of those.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Choose the transformation description that best matches the matrix's effect on the grid.",
        checkId: "matrix-action-check",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A matrix is a machine for transforming space.",
        bullets: [
          "It acts on every vector, not just one.",
          "Watching the grid move reveals the action clearly.",
          "Columns tell where the basis directions are sent.",
        ],
      },
    ],
  },
  {
    slug: "composing-transformations",
    track: linearAlgebra,
    title: "Composing transformations",
    shortTitle: "Compose transformations",
    strapline: "Complex transformations are built by stacking simpler ones in order.",
    summary:
      "Understand matrix multiplication as transformation composition and why order matters.",
    whyItMatters:
      "This idea powers animation pipelines, repeated simulations, and the logic of many multi-step systems.",
    time: "8 min",
    difficulty: "steady build",
    prerequisites: ["linear-algebra:matrices-as-transformations"],
    nextLessons: ["linear-algebra:systems-basis-independence-and-stable-directions", "connections:graphics-simulation-and-dynamical-systems"],
    glossaryTerms: ["matrix", "vector"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "If you rotate a shape and then stretch it, you usually get a different result than stretching first and rotating second.",
          "Composition tracks exactly that order-sensitive stacking of actions.",
        ],
      },
      {
        type: "visual",
        title: "Order matters",
        body: [
          "Some operations commute in ordinary arithmetic, but transformations often do not.",
          "Matrix multiplication encodes 'do this action, then that one' in a compact way.",
        ],
        figureLabel: "A shape undergoing rotate-then-stretch versus stretch-then-rotate.",
        figureSummary: "The order of transformations changes the final result.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Pick two transformations and switch their order.",
          "Watch both results side by side so the difference feels concrete rather than abstract.",
        ],
        interactiveId: "transform-composer",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These examples are optional if you want more concrete intuition.",
        examples: [
          {
            title: "Graphics pipelines",
            summary: "A model may be scaled, then rotated, then moved into camera space.",
            details: [
              "Each step is a transformation.",
              "Changing the order changes the visual result, so composition matters a lot.",
            ],
          },
          {
            title: "Robot arm motion",
            summary: "A sequence of joint rotations creates a final position and orientation.",
            details: [
              "The order of joint actions matters because each later move happens in a changed frame.",
              "Composition is how we reason about the whole chain.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Matrix multiplication corresponds to composing linear transformations.",
          "If B happens first and A happens second, the combined action is often written as AB acting on a vector.",
        ],
        notation: ["Combined transform: A(Bv) = (AB)v"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Why does the written order feel backward?",
            reassurance: "Because the vector is on the right. The matrix closest to the vector acts first. Once you see it as nested actions, the order becomes less mysterious.",
          },
          {
            confusion: "Does matrix multiplication always mean repeated numbers work?",
            reassurance: "The deeper meaning is composition of actions. The row-column arithmetic is the bookkeeping that makes that composition happen correctly.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Matrix multiplication is action stacking.",
        bullets: [
          "Compose simple transformations to build complex ones.",
          "Order matters.",
          "The algebra works because it tracks what happens to vectors under chained actions.",
        ],
      },
    ],
  },
  {
    slug: "systems-basis-independence-and-stable-directions",
    track: linearAlgebra,
    title: "Systems, basis, independence, and stable directions",
    shortTitle: "Systems and stable directions",
    strapline: "Equations, useful coordinate choices, and stable directions are all different faces of the same linear structure.",
    summary:
      "Connect systems of equations to geometry, see basis as a choice of language, understand independence as new information, and meet eigenvectors as stable directions.",
    whyItMatters:
      "This lesson gathers several 'mature' linear algebra ideas into one intuition-first picture that prepares you for applications.",
    time: "12 min",
    difficulty: "stretch",
    prerequisites: [
      "linear-algebra:combining-and-scaling-vectors",
      "linear-algebra:dot-product-as-alignment-and-projection",
      "linear-algebra:composing-transformations",
    ],
    nextLessons: ["connections:local-linear-view", "connections:graphics-simulation-and-dynamical-systems"],
    glossaryTerms: ["basis", "eigenvector", "matrix"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "Systems of equations are not just algebra chores. They describe intersections, constraints, and whether different pieces of information are truly new.",
          "Basis and independence explain how to describe space efficiently. Eigenvectors reveal directions that a transformation treats in a clean, stable way.",
        ],
      },
      {
        type: "visual",
        title: "One picture, several ideas",
        body: [
          "Two independent vectors span a plane because they bring genuinely new directional information.",
          "A basis is a useful set of such directions. Under a transformation, some special directions may stay on their own line. Those are eigenvector directions.",
        ],
        figureLabel: "Two spanning vectors on a plane and a transformed vector that stays on its own line.",
        figureSummary: "Independence, basis, and stable directions are tightly connected geometric ideas.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Toggle between span, basis, and stable-direction views for the same transformation.",
          "See when two vectors fail to bring new information and which directions remain stable under the matrix.",
        ],
        interactiveId: "basis-eigen",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Use these if you want the abstract ideas tied back to practice.",
        examples: [
          {
            title: "Fitting a line to data",
            summary: "Independent features add genuinely new explanatory power, while redundant ones may mostly repeat each other.",
            details: [
              "Linear independence is one way to talk about 'new information.'",
              "That matters in modeling and machine learning.",
            ],
          },
          {
            title: "Stable modes in a system",
            summary: "Some patterns in a repeated transformation keep their direction even while their size changes.",
            details: [
              "Those are eigenvector-like modes.",
              "They matter in vibration, diffusion, recommendation embeddings, and many dynamical systems.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "A set of vectors is linearly independent if none can be built from the others.",
          "A basis is an independent set that spans the space. An eigenvector v satisfies Av = λv for some scalar λ.",
        ],
        notation: ["Independent: no redundant vector", "Basis: spans + independent", "Eigenvector equation: Av = λv"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does a new-looking vector always add new information?",
            reassurance: "Not if it can already be built from the others. Independence is about whether the direction is genuinely new, not whether the coordinates look different.",
          },
          {
            confusion: "Does an eigenvector stay exactly unchanged?",
            reassurance: "Its direction line stays the same, but its length may stretch, shrink, or flip depending on the eigenvalue.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Pick the direction that will stay on its own line under the shown transformation.",
        checkId: "stable-direction-check",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A good basis is a useful language, independence means genuinely new direction, and eigenvectors mark stable directions of action.",
        bullets: [
          "Systems of equations can be seen geometrically.",
          "Basis and independence describe efficient coordinate languages.",
          "Eigenvectors reveal especially simple directions inside a transformation.",
        ],
      },
    ],
  },
];
