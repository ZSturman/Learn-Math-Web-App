"use client";

import { useMemo, useState } from "react";

import type { CheckId } from "@/lib/types";

import styles from "./GentleCheck.module.css";

type CheckContent = {
  prompt: string;
  options: Array<{
    id: string;
    label: string;
    feedback: string;
    correct: boolean;
  }>;
};

const checks: Record<CheckId, CheckContent> = {
  "graph-story-match": {
    prompt: "A graph rises, goes flat for a while, then rises again. Which story fits best?",
    options: [
      {
        id: "walk-stop-walk",
        label: "Walking away from home, stopping, then walking again",
        feedback: "Yes. Rising distance, then no change, then rising distance again is exactly that story.",
        correct: true,
      },
      {
        id: "constant-cooling",
        label: "Cooling steadily with no pause",
        feedback: "Close, but cooling would usually fall rather than rise and pause.",
        correct: false,
      },
      {
        id: "emptying-bucket",
        label: "A bucket draining at a constant rate",
        feedback: "That would usually look like a steady downward line rather than rise-flat-rise.",
        correct: false,
      },
    ],
  },
  "slope-sign-check": {
    prompt: "If the curve is going downward as you move right, what sign should the slope have nearby?",
    options: [
      {
        id: "positive",
        label: "Positive",
        feedback: "Not quite. Positive slope means the graph rises as you move right.",
        correct: false,
      },
      {
        id: "negative",
        label: "Negative",
        feedback: "Yes. Downward-to-the-right means negative local change.",
        correct: true,
      },
      {
        id: "always-zero",
        label: "Zero",
        feedback: "Zero would mean flat, not descending.",
        correct: false,
      },
    ],
  },
  "accumulation-choice": {
    prompt: "Over the same time interval, which rate graph would accumulate the largest total?",
    options: [
      {
        id: "highest-most-often",
        label: "The one that stays taller above the axis most of the time",
        feedback: "Exactly. More height over the interval means more total buildup.",
        correct: true,
      },
      {
        id: "steepest-line",
        label: "The one with the steepest shape",
        feedback: "Steepness of the rate graph is about how the rate changes, not directly about total accumulation.",
        correct: false,
      },
      {
        id: "most-bounces",
        label: "The one that wiggles the most",
        feedback: "Wiggles alone do not guarantee a larger total. Overall height matters more here.",
        correct: false,
      },
    ],
  },
  "vector-sum-check": {
    prompt: "If one vector points right and another points up, what should their sum feel like?",
    options: [
      {
        id: "diagonal",
        label: "A diagonal move combining both directions",
        feedback: "Yes. Vector addition combines the moves into one resulting move.",
        correct: true,
      },
      {
        id: "cancel",
        label: "They cancel each other automatically",
        feedback: "Only opposite vectors can cancel. Right plus up creates a diagonal result.",
        correct: false,
      },
      {
        id: "ignore-one",
        label: "Only the longer one matters",
        feedback: "Both contributions matter. The result blends both directions.",
        correct: false,
      },
    ],
  },
  "dot-product-sign-check": {
    prompt: "If two vectors are almost perpendicular, what should the dot product be like?",
    options: [
      {
        id: "large-positive",
        label: "Large and positive",
        feedback: "Not usually. Large positive values come from strong same-direction alignment.",
        correct: false,
      },
      {
        id: "near-zero",
        label: "Near zero",
        feedback: "Yes. Perpendicular directions have almost no directional overlap.",
        correct: true,
      },
      {
        id: "strong-negative",
        label: "Strongly negative",
        feedback: "That would suggest the vectors point largely opposite each other.",
        correct: false,
      },
    ],
  },
  "matrix-action-check": {
    prompt: "If a matrix stretches x-values much more than y-values, what should happen to a square?",
    options: [
      {
        id: "wider",
        label: "It becomes wider than it was before",
        feedback: "Yes. Stretching x more strongly widens shapes in the horizontal direction.",
        correct: true,
      },
      {
        id: "pure-rotation",
        label: "It only rotates without changing shape",
        feedback: "A pure rotation keeps lengths the same. Uneven stretching changes the shape.",
        correct: false,
      },
      {
        id: "disappear",
        label: "It disappears completely",
        feedback: "That would require a much more extreme collapse than a simple stretch.",
        correct: false,
      },
    ],
  },
  "stable-direction-check": {
    prompt: "Which direction is a good eigenvector candidate for a stretch matrix that scales x and y separately?",
    options: [
      {
        id: "axes",
        label: "The coordinate axes",
        feedback: "Yes. For simple separate-axis stretching, the axes stay on their own lines.",
        correct: true,
      },
      {
        id: "any-diagonal",
        label: "Any diagonal direction",
        feedback: "Some diagonals may change direction under the transformation rather than staying on their own line.",
        correct: false,
      },
      {
        id: "random-curve",
        label: "A curved path",
        feedback: "Eigenvectors are vector directions, so we are looking for straight-line directions through the origin.",
        correct: false,
      },
    ],
  },
};

export function GentleCheck({ checkId }: { checkId: CheckId }) {
  const [selected, setSelected] = useState<string | null>(null);
  const content = checks[checkId];
  const chosen = useMemo(() => content.options.find((option) => option.id === selected), [content.options, selected]);

  return (
    <div className={styles.card}>
      <p className={styles.prompt}>{content.prompt}</p>
      <div className={styles.options}>
        {content.options.map((option) => (
          <button
            className={`${styles.option} ${selected === option.id ? styles.optionActive : ""}`}
            key={option.id}
            onClick={() => setSelected(option.id)}
            type="button"
          >
            <span>{option.label}</span>
          </button>
        ))}
      </div>
      {chosen ? (
        <div className={`${styles.feedback} ${chosen.correct ? styles.feedbackGood : styles.feedbackSoft}`}>
          <strong>{chosen.correct ? "Nice instinct." : "Good try."}</strong>
          <p>{chosen.feedback}</p>
        </div>
      ) : null}
    </div>
  );
}
