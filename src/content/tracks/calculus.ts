import type { LessonMeta } from "@/lib/types";

const calculus = "calculus";

export const calculusLessons: LessonMeta[] = [
  {
    slug: "change-and-slope",
    track: calculus,
    title: "Change and slope",
    shortTitle: "Change and slope",
    strapline: "Slope begins as a simple answer to one question: how much does the output change when the input changes?",
    summary:
      "Understand average change as a useful first measure of behavior and as the doorway into more local ideas.",
    whyItMatters:
      "Slope is the bridge from graph-reading intuition into derivatives, optimization, and practical rate questions.",
    time: "9 min",
    difficulty: "gentle start",
    prerequisites: ["foundations:quantities-and-relationships", "foundations:graphs-as-stories"],
    nextLessons: ["calculus:derivative-as-how-fast-right-now", "calculus:accumulation-and-integrals"],
    glossaryTerms: ["graph", "slope"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "Suppose a car goes from 20 miles to 80 miles over one hour. The key question is not just the start and end values. It is how quickly distance changed.",
          "Slope gives us a first language for that question.",
        ],
      },
      {
        type: "visual",
        title: "Average change as steepness",
        body: [
          "On a graph, slope compares horizontal change with vertical change.",
          "A steeper rise means the output is changing more for each step in the input. A downward slope means the output decreases as input grows.",
        ],
        figureLabel: "Several line segments with different steepness and directions.",
        figureSummary: "Steeper lines mean larger change per step. Negative slopes mean the output moves downward as input increases.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Move two points on a curve and watch the secant line update.",
          "Pay attention to how the average slope changes when the points are far apart versus close together.",
        ],
        interactiveId: "secant-slope",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These are optional grounding examples if you want them.",
        examples: [
          {
            title: "Speed on a road trip",
            summary: "Average speed is total distance divided by total time.",
            details: [
              "Even if your speed changed a lot during the drive, the average slope of distance versus time still tells you the trip-wide pace.",
              "Later we will refine this idea to 'speed right now.'",
            ],
          },
          {
            title: "Budget changes",
            summary: "If your savings graph rises sharply, you are building savings faster per week than before.",
            details: [
              "A slope turns a graph into a sentence about rate.",
              "That is useful even before any formal calculus notation appears.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "Average slope between two points is change in output divided by change in input.",
          "You may see this written using the Greek letter delta, which simply means 'change.'",
        ],
        notation: ["Average slope = Δy / Δx", "Positive slope: output rises", "Negative slope: output falls"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does one slope describe the whole curve?",
            reassurance: "Only for a straight line. On a curve, the average slope depends on which interval you choose.",
          },
          {
            confusion: "Is a steep graph always 'better'?",
            reassurance: "No. Steepness just means faster change. Whether that is good depends on the situation.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Predict whether the slope is positive, negative, or close to zero before you move the point.",
        checkId: "slope-sign-check",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Slope is a sentence about how strongly one quantity responds to another.",
        bullets: [
          "Average slope compares total output change to total input change.",
          "Steeper means more change per step.",
          "Curves prepare us for the question 'what about slope right now?'",
        ],
      },
    ],
  },
  {
    slug: "derivative-as-how-fast-right-now",
    track: calculus,
    title: "Derivative as how fast right now",
    shortTitle: "Derivative intuition",
    strapline: "The derivative refines average change into local change at one moment or one input.",
    summary:
      "Move from average slope to the idea of instantaneous change by zooming in on smaller and smaller intervals.",
    whyItMatters:
      "Derivatives power motion, optimization, approximation, and many real systems where the local trend matters more than the long-run average.",
    time: "10 min",
    difficulty: "steady build",
    prerequisites: ["calculus:change-and-slope"],
    nextLessons: ["calculus:why-derivatives-and-integrals-are-connected", "calculus:approximation-and-optimization", "connections:local-linear-view"],
    glossaryTerms: ["derivative", "slope"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "Average speed tells you about the whole trip. Instantaneous speed tells you what is happening right now.",
          "The derivative is the mathematical version of that shift from whole-interval thinking to local thinking.",
        ],
        support: "If 'instantaneous' feels paradoxical, that is normal. The trick is not magic. It is controlled zooming.",
      },
      {
        type: "visual",
        title: "Zooming toward a tangent",
        body: [
          "Take two nearby points on a curve and draw a secant line. As the points get closer, the secant settles toward a tangent line.",
          "That tangent line gives the best local straight-line description of the curve at that point.",
        ],
        figureLabel: "A curved graph with secant lines shrinking toward a tangent.",
        figureSummary: "Smaller intervals reveal local change more precisely.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Use the point slider to move across the curve and watch the tangent tilt update.",
          "Try guessing the sign of the derivative before you look: positive, negative, or nearly zero.",
        ],
        interactiveId: "derivative-viewer",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "You can skip these if the local-change picture already feels solid.",
        examples: [
          {
            title: "Motion and acceleration",
            summary: "A distance graph can have a positive slope while the slope itself is getting steeper or flatter.",
            details: [
              "The derivative of distance with respect to time is velocity.",
              "The derivative of velocity with respect to time is acceleration, which tells you whether your speed is changing.",
            ],
          },
          {
            title: "Temperature changes",
            summary: "Two afternoons can reach the same final temperature, but one may warm up much faster early on.",
            details: [
              "The derivative tracks that local warming rate.",
              "That matters when the timing of the change is important.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "The derivative is defined as a limit of average slopes over shrinking intervals.",
          "In practice, the heart of the idea is simpler: a derivative gives the best local rate of change at a point.",
        ],
        notation: ["Derivative notation: f'(x)", "Also common: dy/dx", "Meaning: local rate of change"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "How can there be change at a single instant if there is no interval there?",
            reassurance: "We do not divide by a truly zero interval. We look at what the average slopes approach as the interval shrinks.",
          },
          {
            confusion: "Is the derivative the same as the function?",
            reassurance: "No. The function tells you the value. The derivative tells you how that value is changing nearby.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A derivative is a local 'how fast right now' meter.",
        bullets: [
          "Start from average slope.",
          "Shrink the interval and watch the slope settle locally.",
          "The result is the tangent-based rate of change at a point.",
        ],
      },
      {
        type: "connection",
        title: "Where this goes next",
        body: [
          "Once you know local rate, you can use it to approximate behavior nearby and to reason about totals built from changing rates.",
        ],
        links: [
          { label: "Continue to accumulation and integrals", href: "/learn/calculus/accumulation-and-integrals" },
          { label: "Preview local linear view", href: "/connections/local-linear-view" },
        ],
      },
    ],
  },
  {
    slug: "accumulation-and-integrals",
    track: calculus,
    title: "Accumulation and integrals",
    shortTitle: "Accumulation",
    strapline: "An integral answers the total built from lots of tiny contributions.",
    summary:
      "Understand integration as accumulation: water filling a tank, money compounding, distance building up from speed, and more.",
    whyItMatters:
      "Many real questions ask for totals, not instantaneous rates. Integrals connect small changes to big outcomes.",
    time: "10 min",
    difficulty: "steady build",
    prerequisites: ["foundations:graphs-as-stories", "calculus:change-and-slope"],
    nextLessons: ["calculus:why-derivatives-and-integrals-are-connected", "calculus:exponential-growth-decay-and-e"],
    glossaryTerms: ["integral", "graph"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "If you know how quickly water flows into a tank at each moment, you can ask a natural follow-up question: how much water is in the tank after an hour?",
          "That is an accumulation question, and it points straight toward integrals.",
        ],
      },
      {
        type: "visual",
        title: "Tiny pieces build a total",
        body: [
          "Break time into many tiny chunks. During each chunk, the rate contributes a small amount to the total.",
          "Add enough of those tiny contributions together and you recover the whole buildup.",
        ],
        figureLabel: "A rate graph with stacked thin rectangles filling the area underneath.",
        figureSummary: "Small contributions under a rate graph build a total accumulated amount.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Adjust the rate curve and watch the running total build from left to right.",
          "Notice that the total changes fastest where the rate graph is tallest.",
        ],
        interactiveId: "accumulation-builder",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These examples are here if you want to feel the idea in different settings.",
        examples: [
          {
            title: "Distance from speed",
            summary: "If speed changes over time, total distance is accumulated speed.",
            details: [
              "A high speed for a short time and a moderate speed for a long time can contribute similar total distance.",
              "Thinking in accumulation helps separate rate from total.",
            ],
          },
          {
            title: "Budgeting with small purchases",
            summary: "Lots of tiny spending events add up to a monthly total.",
            details: [
              "An integral is the formal version of that 'many small things build one whole' idea.",
              "It is useful whenever contributions are happening continuously or very frequently.",
            ],
          },
          {
            title: "Population change",
            summary: "If births and deaths create a changing net growth rate, the total population reflects the accumulation of that rate over time.",
            details: [
              "Rate answers 'how population is changing now.'",
              "Accumulation answers 'what total population that changing rate creates.'",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "The definite integral adds up tiny contributions across an interval.",
          "Area under a rate curve is a helpful picture because height times tiny width gives a tiny amount, and many tiny amounts add together.",
        ],
        notation: ["Definite integral: ∫ from a to b", "Meaning: total accumulation over an interval"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Is an integral always area?",
            reassurance: "Area is the picture. The deeper idea is accumulation. Sometimes that accumulated quantity is distance, charge, money, or probability rather than literal geometric area.",
          },
          {
            confusion: "Do the tiny rectangles have to be perfectly exact?",
            reassurance: "The approximation improves as the rectangles get thinner. The integral is the ideal limit of that process.",
          },
        ],
      },
      {
        type: "check",
        title: "Optional gentle check",
        intro: "Choose which changing-rate graph would build the largest total over the same interval.",
        checkId: "accumulation-choice",
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "An integral is a total built from tiny pieces.",
        bullets: [
          "Rates describe local change.",
          "Integrals gather many small contributions into a whole.",
          "Area under a rate graph is a powerful accumulation picture.",
        ],
      },
    ],
  },
  {
    slug: "why-derivatives-and-integrals-are-connected",
    track: calculus,
    title: "Why derivatives and integrals are connected",
    shortTitle: "Rate and total",
    strapline: "Rate and total are two sides of one ongoing process.",
    summary:
      "See why accumulation and local rate fit together so tightly, and why this relationship is the beating heart of calculus.",
    whyItMatters:
      "This connection transforms calculus from two separate toolboxes into one coherent idea about changing systems.",
    time: "10 min",
    difficulty: "steady build",
    prerequisites: ["calculus:derivative-as-how-fast-right-now", "calculus:accumulation-and-integrals"],
    nextLessons: ["calculus:exponential-growth-decay-and-e", "calculus:approximation-and-optimization", "connections:local-linear-view"],
    glossaryTerms: ["derivative", "integral"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "If a running total is built from a rate, then the rate tells you how fast the total itself is growing at each moment.",
          "That simple sentence is the intuitive heart of the fundamental connection between derivatives and integrals.",
        ],
      },
      {
        type: "visual",
        title: "A running-total graph has its own slope",
        body: [
          "Imagine a tank filling at a changing rate. The total amount of water rises over time.",
          "Where the inflow rate is larger, the total-water graph becomes steeper. That is the link: the rate controls the slope of the accumulated total.",
        ],
        figureLabel: "A rate graph paired with a running-total graph whose steepness follows the rate.",
        figureSummary: "The slope of the running total matches the original rate.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Compare a rate graph and its running-total graph side by side.",
          "Watch how changing the rate reshapes the steepness of the accumulated total.",
        ],
        interactiveId: "rate-area-link",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "These examples are optional if you want extra grounding.",
        examples: [
          {
            title: "Water flow into a tank",
            summary: "Flow rate explains how sharply the total amount of water rises.",
            details: [
              "High flow means the total climbs quickly.",
              "Zero flow means the total flattens temporarily.",
            ],
          },
          {
            title: "Driving and odometer reading",
            summary: "Speed is the rate; distance on the odometer is the running total.",
            details: [
              "Your speedometer tells how fast the total distance is increasing right now.",
              "That is exactly the derivative-integral relationship in everyday form.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "If you accumulate a rate function and then differentiate the result, you recover the original rate.",
          "In the other direction, integrating a derivative tells you the total change across an interval.",
        ],
        notation: ["Differentiate an accumulation -> recover the rate", "Integrate a rate -> recover total change"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does every integral and derivative pair undo each other perfectly?",
            reassurance: "They connect very tightly, but details like constants and intervals matter. The big intuition is still rate <-> total.",
          },
          {
            confusion: "Why does area show up here again?",
            reassurance: "Because area under a rate graph is the visual package of many tiny contributions. It is the cleanest accumulation picture we have.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A derivative reads local change; an integral builds total change.",
        bullets: [
          "Rates create totals over time.",
          "The slope of a running total matches the original rate.",
          "This connection is why calculus feels like one subject instead of two.",
        ],
      },
    ],
  },
  {
    slug: "exponential-growth-decay-and-e",
    track: calculus,
    title: "Exponential growth, decay, and e",
    shortTitle: "Growth, decay, and e",
    strapline: "Exponential behavior shows up when the amount you already have changes how fast you keep changing.",
    summary:
      "Build intuition for self-reinforcing growth and self-fading decay, and meet e as the natural language of continuous proportional change.",
    whyItMatters:
      "This lesson connects calculus to compounding, population change, cooling, and many feedback-driven systems.",
    time: "10 min",
    difficulty: "steady build",
    prerequisites: ["calculus:accumulation-and-integrals", "calculus:why-derivatives-and-integrals-are-connected"],
    nextLessons: ["calculus:approximation-and-optimization", "connections:optimization-and-learning"],
    glossaryTerms: ["exponential-growth", "derivative", "integral"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "Some changes are self-reinforcing. The more you already have, the faster you grow. Other changes are self-fading. The more difference is left, the faster decay happens.",
          "Exponential models capture that kind of proportional change.",
        ],
      },
      {
        type: "visual",
        title: "Why the curve bends the way it does",
        body: [
          "In exponential growth, the curve begins gently and then rises more sharply because each new amount is growing from a larger base.",
          "In exponential decay, the curve drops quickly at first and then eases because less difference remains to be shed.",
        ],
        figureLabel: "One growth curve rising faster over time and one decay curve flattening toward zero.",
        figureSummary: "Proportional change creates distinctive curved behavior.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Adjust the proportional growth or decay rate and watch the curve respond.",
          "Notice how small parameter changes can create very different long-run outcomes.",
        ],
        interactiveId: "growth-tuner",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Use these if you want more concrete anchors.",
        examples: [
          {
            title: "Compounding money",
            summary: "Interest grows from the current balance, not just from the original deposit.",
            details: [
              "That is why compound growth accelerates over time.",
              "Continuous compounding is where the constant e naturally appears.",
            ],
          },
          {
            title: "Population growth and decay",
            summary: "A population can grow roughly in proportion to its current size when resources are abundant.",
            details: [
              "Likewise, radioactive decay or cooling often depends on how much remains.",
              "The current amount influences the current rate.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "When a quantity's derivative is proportional to the quantity itself, exponential functions appear naturally.",
          "The number e is special because the function e^x is its own derivative, making it the most natural continuous-growth language.",
        ],
        notation: ["Proportional change: y' = ky", "Natural solution shape: y = Ae^(kt)"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "Does exponential always mean extremely fast?",
            reassurance: "Not immediately. Exponential growth often starts quietly and becomes dramatic later. Exponential decay can feel like rapid drop followed by a long tail.",
          },
          {
            confusion: "Is e just another arbitrary constant to memorize?",
            reassurance: "It is special because it makes continuous proportional change remarkably clean to describe.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "Exponential behavior happens when the current amount helps control the current rate.",
        bullets: [
          "Growth feeds on what is already there.",
          "Decay often depends on how much is left to lose.",
          "e appears naturally in continuous proportional change.",
        ],
      },
    ],
  },
  {
    slug: "approximation-and-optimization",
    track: calculus,
    title: "Approximation and optimization",
    shortTitle: "Approximation and optimization",
    strapline: "Local change helps us build useful approximations and make better choices.",
    summary:
      "Use derivatives as local guides for approximation and as signals that help us improve or optimize decisions.",
    whyItMatters:
      "This is where calculus starts to feel like a practical decision-making tool rather than only a set of symbolic tricks.",
    time: "10 min",
    difficulty: "stretch",
    prerequisites: ["calculus:derivative-as-how-fast-right-now", "calculus:why-derivatives-and-integrals-are-connected"],
    nextLessons: ["connections:local-linear-view", "connections:optimization-and-learning"],
    glossaryTerms: ["approximation", "optimization", "derivative"],
    blocks: [
      {
        type: "intro",
        title: "Why this matters",
        body: [
          "If you know the local trend of a system, you can make a useful short-step prediction without understanding everything perfectly.",
          "That same local information can also tell you which direction improves a design, a budget, or a model.",
        ],
      },
      {
        type: "visual",
        title: "Local straight lines and best nearby choices",
        body: [
          "A curve may be complicated globally but look almost straight when you zoom in closely enough.",
          "That local straight-line view lets you estimate nearby values and notice where the curve turns from rising to falling.",
        ],
        figureLabel: "A curve with a tangent line and a highlighted peak where the slope flattens.",
        figureSummary: "Local linear views support approximation, while flat slopes often mark candidate optima.",
      },
      {
        type: "interactive",
        title: "Try it",
        body: [
          "Move a point along the curve to compare the true value with the local linear approximation.",
          "Then slide the decision variable to see how the slope changes sign around a best choice.",
        ],
        interactiveId: "optimization-explorer",
      },
      {
        type: "exampleGroup",
        title: "Real-life examples",
        intro: "Open any example that feels relevant. None are required.",
        examples: [
          {
            title: "Choosing a product price",
            summary: "Raising price can increase revenue per sale while lowering the number of buyers.",
            details: [
              "Optimization asks how those competing effects balance.",
              "Slope tells you whether a small move in one direction helps or hurts near your current choice.",
            ],
          },
          {
            title: "Fitting a line to data",
            summary: "When a model is slightly wrong, you can adjust its parameters in the direction that reduces error.",
            details: [
              "That local guidance becomes a practical optimization loop.",
              "Later, this idea grows into gradient-based learning.",
            ],
          },
        ],
      },
      {
        type: "formalPeek",
        title: "Optional formal view",
        body: [
          "A tangent line gives a first-order approximation near a point.",
          "Candidate maxima and minima often appear where the derivative is zero or changes sign, though context still matters.",
        ],
        notation: ["Local linear model: f(a) + f'(a)(x - a)", "Optimization clue: look for flat or sign-changing slopes"],
      },
      {
        type: "confusions",
        title: "Common confusions",
        items: [
          {
            confusion: "If the derivative is zero, is that always the best point?",
            reassurance: "No. It is a clue, not a guarantee. You still need to check whether the point is a peak, a valley, or just a flat moment.",
          },
          {
            confusion: "Does approximation mean we are being sloppy?",
            reassurance: "No. Approximation is often the smartest way to reason locally when exact global analysis would be too heavy or unnecessary.",
          },
        ],
      },
      {
        type: "recap",
        title: "Quick recap",
        mentalModel: "A derivative is both a nearby predictor and a direction signal for improvement.",
        bullets: [
          "Zoomed-in curves look locally simpler.",
          "That local simplicity powers approximation.",
          "Slope direction helps optimization by telling you which way to step.",
        ],
      },
      {
        type: "connection",
        title: "Where this goes next",
        body: [
          "This lesson is the on-ramp to machine learning, gradients, and local linear maps in more than one direction.",
        ],
        links: [
          { label: "Continue to local linear view", href: "/connections/local-linear-view" },
          { label: "Continue to optimization and learning", href: "/connections/optimization-and-learning" },
        ],
      },
    ],
  },
];
