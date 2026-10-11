"use client";

import { useMemo, useState } from "react";

import { useReducedMotion } from "@/lib/useReducedMotion";
import type { InteractiveId } from "@/lib/types";

import styles from "./InteractiveBlockRenderer.module.css";

const plot = {
  width: 360,
  height: 220,
  padding: 28,
};

type Point = { x: number; y: number };
type Matrix2D = [[number, number], [number, number]];

function samplePoints(fn: (x: number) => number, min: number, max: number, count = 120) {
  return Array.from({ length: count }, (_, index) => {
    const x = min + (index / (count - 1)) * (max - min);
    return { x, y: fn(x) };
  });
}

function scalePoint(point: Point, xMin: number, xMax: number, yMin: number, yMax: number) {
  const x = plot.padding + ((point.x - xMin) / (xMax - xMin)) * (plot.width - plot.padding * 2);
  const y =
    plot.height -
    plot.padding -
    ((point.y - yMin) / (yMax - yMin)) * (plot.height - plot.padding * 2);
  return { x, y };
}

function pathFromPoints(points: Point[], xMin: number, xMax: number, yMin: number, yMax: number) {
  return points
    .map((point, index) => {
      const scaled = scalePoint(point, xMin, xMax, yMin, yMax);
      return `${index === 0 ? "M" : "L"} ${scaled.x.toFixed(2)} ${scaled.y.toFixed(2)}`;
    })
    .join(" ");
}

function applyMatrix(matrix: Matrix2D, point: Point): Point {
  return {
    x: matrix[0][0] * point.x + matrix[0][1] * point.y,
    y: matrix[1][0] * point.x + matrix[1][1] * point.y,
  };
}

function renderAxes(xMin: number, xMax: number, yMin: number, yMax: number) {
  const xAxis = pathFromPoints(
    [
      { x: xMin, y: 0 },
      { x: xMax, y: 0 },
    ],
    xMin,
    xMax,
    yMin,
    yMax,
  );
  const yAxis = pathFromPoints(
    [
      { x: 0, y: yMin },
      { x: 0, y: yMax },
    ],
    xMin,
    xMax,
    yMin,
    yMax,
  );

  return (
    <>
      <path d={xAxis} className={styles.axis} />
      <path d={yAxis} className={styles.axis} />
    </>
  );
}

function GraphFrame({
  xMin,
  xMax,
  yMin,
  yMax,
  children,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      className={styles.graph}
      viewBox={`0 0 ${plot.width} ${plot.height}`}
      role="img"
      aria-label="Interactive math visualization"
    >
      <rect className={styles.graphBackdrop} height={plot.height} rx="22" width={plot.width} />
      {renderAxes(xMin, xMax, yMin, yMax)}
      {children}
    </svg>
  );
}

function NumberRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.numberRow}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function FunctionMachineExplorer() {
  const [input, setInput] = useState(4);
  const [rule, setRule] = useState("double-plus-one");

  const output = useMemo(() => {
    switch (rule) {
      case "gentle-square":
        return Math.round((0.35 * input * input + 1) * 10) / 10;
      case "half-plus-three":
        return Math.round((input / 2 + 3) * 10) / 10;
      default:
        return input * 2 + 1;
    }
  }, [input, rule]);

  const explanation =
    rule === "gentle-square"
      ? "This rule grows slowly at first and then faster as the input gets larger."
      : rule === "half-plus-three"
        ? "This rule shrinks the input before shifting everything upward."
        : "This rule keeps the relationship simple and predictable: double, then add one.";

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Choose a rule</span>
          <select value={rule} onChange={(event) => setRule(event.target.value)}>
            <option value="double-plus-one">Double, then add one</option>
            <option value="gentle-square">Gentle square curve</option>
            <option value="half-plus-three">Half, then add three</option>
          </select>
        </label>
        <label className={styles.control}>
          <span>Input</span>
          <input
            max={10}
            min={0}
            onChange={(event) => setInput(Number(event.target.value))}
            type="range"
            value={input}
          />
        </label>
      </div>
      <div className={styles.machineRow}>
        <div className={styles.machineCard}>
          <small>Input</small>
          <strong>{input}</strong>
        </div>
        <div className={styles.machineArrow}>→</div>
        <div className={styles.machineCard}>
          <small>Rule</small>
          <strong>{rule.replaceAll("-", " ")}</strong>
        </div>
        <div className={styles.machineArrow}>→</div>
        <div className={styles.machineCard}>
          <small>Output</small>
          <strong>{output}</strong>
        </div>
      </div>
      <p className={styles.helperText}>{explanation}</p>
    </div>
  );
}

function GraphStoryExplorer() {
  const stories = {
    walk: {
      title: "Walking away, stopping, then walking again",
      points: [
        { x: 0, y: 0 },
        { x: 2, y: 3 },
        { x: 4, y: 3 },
        { x: 6, y: 6 },
      ],
      note: "A flat section means the distance from home is not changing.",
    },
    cool: {
      title: "Cooling down after a hot drink is poured",
      points: samplePoints((x) => 6 * Math.exp(-x / 2.8) + 0.3, 0, 6, 60),
      note: "The graph drops quickly at first and then levels off as it nears room temperature.",
    },
    save: {
      title: "Saving money at a steady pace",
      points: [
        { x: 0, y: 0.8 },
        { x: 6, y: 5.6 },
      ],
      note: "A steady straight rise tells a story of consistent accumulation.",
    },
  } as const;

  const [storyKey, setStoryKey] = useState<keyof typeof stories>("walk");
  const story = stories[storyKey];
  const points = Array.isArray(story.points) ? story.points : [];

  return (
    <div className={styles.panel}>
      <div className={styles.buttonRow}>
        {(Object.keys(stories) as Array<keyof typeof stories>).map((key) => (
          <button
            className={`${styles.choiceButton} ${storyKey === key ? styles.choiceButtonActive : ""}`}
            key={key}
            onClick={() => setStoryKey(key)}
            type="button"
          >
            {stories[key].title}
          </button>
        ))}
      </div>
      <GraphFrame xMax={6} xMin={0} yMax={7} yMin={0}>
        <path d={pathFromPoints(points, 0, 6, 0, 7)} className={styles.curve} />
      </GraphFrame>
      <p className={styles.helperText}>{story.note}</p>
    </div>
  );
}

function VectorPlayground() {
  const [x, setX] = useState(3);
  const [y, setY] = useState(2);
  const [baseX, setBaseX] = useState(0);
  const [baseY, setBaseY] = useState(0);

  const extent = Math.max(6, Math.abs(baseX), Math.abs(baseY), Math.abs(baseX + x), Math.abs(baseY + y)) + 1;
  const start = scalePoint({ x: baseX, y: baseY }, -extent, extent, -extent, extent);
  const end = scalePoint({ x: baseX + x, y: baseY + y }, -extent, extent, -extent, extent);
  const length = Math.sqrt(x * x + y * y).toFixed(2);

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Horizontal component</span>
          <input max={6} min={-6} onChange={(event) => setX(Number(event.target.value))} type="range" value={x} />
        </label>
        <label className={styles.control}>
          <span>Vertical component</span>
          <input max={6} min={-6} onChange={(event) => setY(Number(event.target.value))} type="range" value={y} />
        </label>
        <label className={styles.control}>
          <span>Arrow base x</span>
          <input
            max={4}
            min={-4}
            onChange={(event) => setBaseX(Number(event.target.value))}
            type="range"
            value={baseX}
          />
        </label>
        <label className={styles.control}>
          <span>Arrow base y</span>
          <input
            max={4}
            min={-4}
            onChange={(event) => setBaseY(Number(event.target.value))}
            type="range"
            value={baseY}
          />
        </label>
      </div>
      <GraphFrame xMax={extent} xMin={-extent} yMax={extent} yMin={-extent}>
        <line className={styles.vectorLine} x1={start.x} x2={end.x} y1={start.y} y2={end.y} />
        <circle className={styles.point} cx={start.x} cy={start.y} r="4" />
        <circle className={styles.pointAccent} cx={end.x} cy={end.y} r="5" />
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Vector" value={`(${x}, ${y})`} />
        <NumberRow label="Magnitude" value={length} />
      </div>
    </div>
  );
}

function SecantSlopeExplorer() {
  const [left, setLeft] = useState(1);
  const [right, setRight] = useState(4);
  const fn = (x: number) => 0.22 * (x - 1.5) * (x - 6) + Math.sin(x * 1.2) + 2;
  const curve = samplePoints(fn, 0, 8, 120);
  const p1 = { x: left, y: fn(left) };
  const p2 = { x: right, y: fn(right) };
  const slope = ((p2.y - p1.y) / (p2.x - p1.x)).toFixed(2);
  const secantPath = pathFromPoints([p1, p2], 0, 8, -1, 6.5);

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Left point</span>
          <input max={6.5} min={0.5} onChange={(event) => setLeft(Number(event.target.value))} step={0.1} type="range" value={left} />
        </label>
        <label className={styles.control}>
          <span>Right point</span>
          <input
            max={7.5}
            min={left + 0.4}
            onChange={(event) => setRight(Number(event.target.value))}
            step={0.1}
            type="range"
            value={right}
          />
        </label>
      </div>
      <GraphFrame xMax={8} xMin={0} yMax={6.5} yMin={-1}>
        <path className={styles.curve} d={pathFromPoints(curve, 0, 8, -1, 6.5)} />
        <path className={styles.highlightLine} d={secantPath} />
        {[p1, p2].map((point) => {
          const scaled = scalePoint(point, 0, 8, -1, 6.5);
          return <circle className={styles.pointAccent} cx={scaled.x} cy={scaled.y} key={`${point.x}-${point.y}`} r="5" />;
        })}
      </GraphFrame>
      <NumberRow label="Average slope on this interval" value={slope} />
    </div>
  );
}

function DerivativeViewer() {
  const [x, setX] = useState(2.4);
  const fn = (value: number) => 0.25 * value * value - 1.2 * value + 2 + Math.sin(value * 1.4);
  const derivative = (value: number) => 0.5 * value - 1.2 + 1.4 * Math.cos(value * 1.4);
  const curve = samplePoints(fn, -1, 6, 140);
  const y = fn(x);
  const slope = derivative(x);
  const tangent = samplePoints((value) => y + slope * (value - x), -1, 6, 24);
  const point = scalePoint({ x, y }, -1, 6, -1, 6);

  return (
    <div className={styles.panel}>
      <label className={styles.control}>
        <span>Move the point</span>
        <input max={6} min={-1} onChange={(event) => setX(Number(event.target.value))} step={0.05} type="range" value={x} />
      </label>
      <GraphFrame xMax={6} xMin={-1} yMax={6} yMin={-1}>
        <path className={styles.curve} d={pathFromPoints(curve, -1, 6, -1, 6)} />
        <path className={styles.highlightLine} d={pathFromPoints(tangent, -1, 6, -1, 6)} />
        <circle className={styles.pointAccent} cx={point.x} cy={point.y} r="5" />
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Point" value={`x = ${x.toFixed(2)}`} />
        <NumberRow label="Derivative" value={slope.toFixed(2)} />
      </div>
    </div>
  );
}

function AccumulationBuilder() {
  const [baseRate, setBaseRate] = useState(2.2);
  const [wave, setWave] = useState(1.4);
  const fn = (x: number) => Math.max(0.3, baseRate + wave * Math.sin((x / 6) * Math.PI * 2));
  const rateCurve = samplePoints(fn, 0, 6, 80);
  const totalPoints: Point[] = [];
  let running = 0;
  for (let index = 0; index < rateCurve.length; index += 1) {
    if (index > 0) {
      running += rateCurve[index].y * (6 / rateCurve.length);
    }
    totalPoints.push({ x: rateCurve[index].x, y: running });
  }

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Base rate</span>
          <input max={4} min={0.5} onChange={(event) => setBaseRate(Number(event.target.value))} step={0.1} type="range" value={baseRate} />
        </label>
        <label className={styles.control}>
          <span>Rate wobble</span>
          <input max={2} min={0} onChange={(event) => setWave(Number(event.target.value))} step={0.1} type="range" value={wave} />
        </label>
      </div>
      <div className={styles.doubleGraph}>
        <GraphFrame xMax={6} xMin={0} yMax={5.2} yMin={0}>
          {rateCurve.filter((_, index) => index % 6 === 0).map((point) => {
            const bottom = scalePoint({ x: point.x, y: 0 }, 0, 6, 0, 5.2);
            const top = scalePoint(point, 0, 6, 0, 5.2);
            return (
              <rect
                className={styles.bar}
                height={bottom.y - top.y}
                key={`${point.x}-${point.y}`}
                width="12"
                x={top.x - 6}
                y={top.y}
              />
            );
          })}
          <path className={styles.curveMuted} d={pathFromPoints(rateCurve, 0, 6, 0, 5.2)} />
        </GraphFrame>
        <GraphFrame xMax={6} xMin={0} yMax={18} yMin={0}>
          <path className={styles.curve} d={pathFromPoints(totalPoints, 0, 6, 0, 18)} />
        </GraphFrame>
      </div>
      <div className={styles.numberGrid}>
        <NumberRow label="Current total" value={totalPoints.at(-1)?.y.toFixed(1) ?? "0"} />
        <NumberRow label="Average rate" value={(rateCurve.reduce((sum, point) => sum + point.y, 0) / rateCurve.length).toFixed(2)} />
      </div>
    </div>
  );
}

function RateAreaLink() {
  const [amplitude, setAmplitude] = useState(1.4);
  const fn = (x: number) => 2 + amplitude * Math.sin((x / 8) * Math.PI * 2);
  const rateCurve = samplePoints(fn, 0, 8, 100);
  const totalPoints: Point[] = [];
  let running = 0;
  for (let index = 0; index < rateCurve.length; index += 1) {
    if (index > 0) {
      running += rateCurve[index].y * (8 / rateCurve.length);
    }
    totalPoints.push({ x: rateCurve[index].x, y: running });
  }

  return (
    <div className={styles.panel}>
      <label className={styles.control}>
        <span>Change the rate pattern</span>
        <input max={2.5} min={0.2} onChange={(event) => setAmplitude(Number(event.target.value))} step={0.1} type="range" value={amplitude} />
      </label>
      <div className={styles.doubleGraph}>
        <GraphFrame xMax={8} xMin={0} yMax={4.8} yMin={0}>
          <path className={styles.curve} d={pathFromPoints(rateCurve, 0, 8, 0, 4.8)} />
        </GraphFrame>
        <GraphFrame xMax={8} xMin={0} yMax={24} yMin={0}>
          <path className={styles.curveMuted} d={pathFromPoints(totalPoints, 0, 8, 0, 24)} />
        </GraphFrame>
      </div>
      <p className={styles.helperText}>
        Where the top graph is taller, the bottom graph becomes steeper. That is rate and accumulation talking to each other.
      </p>
    </div>
  );
}

function GrowthTuner() {
  const [rate, setRate] = useState(0.22);
  const [start, setStart] = useState(10);
  const points = Array.from({ length: 10 }, (_, index) => ({ x: index, y: start * Math.exp(rate * index) }));
  const decayPoints = Array.from({ length: 10 }, (_, index) => ({ x: index, y: start * Math.exp(-rate * index) }));

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Starting amount</span>
          <input max={20} min={2} onChange={(event) => setStart(Number(event.target.value))} type="range" value={start} />
        </label>
        <label className={styles.control}>
          <span>Growth / decay strength</span>
          <input max={0.4} min={0.05} onChange={(event) => setRate(Number(event.target.value))} step={0.01} type="range" value={rate} />
        </label>
      </div>
      <GraphFrame xMax={9} xMin={0} yMax={120} yMin={0}>
        <path className={styles.curve} d={pathFromPoints(points, 0, 9, 0, 120)} />
        <path className={styles.curveMuted} d={pathFromPoints(decayPoints, 0, 9, 0, 120)} />
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Growth after 9 steps" value={points.at(-1)?.y.toFixed(1) ?? "0"} />
        <NumberRow label="Decay after 9 steps" value={decayPoints.at(-1)?.y.toFixed(1) ?? "0"} />
      </div>
    </div>
  );
}

function OptimizationExplorer() {
  const [x, setX] = useState(1.2);
  const fn = (value: number) => 0.45 * Math.pow(value - 1.8, 2) + 0.35 * Math.sin(value * 2.1) + 1.6;
  const derivative = (value: number) => 0.9 * (value - 1.8) + 0.735 * Math.cos(value * 2.1);
  const curve = samplePoints(fn, -1, 5, 120);
  const y = fn(x);
  const slope = derivative(x);
  const tangent = samplePoints((value) => y + slope * (value - x), -1, 5, 24);
  const point = scalePoint({ x, y }, -1, 5, 0, 5);
  const direction = slope > 0 ? "move left" : slope < 0 ? "move right" : "stay nearby";

  return (
    <div className={styles.panel}>
      <label className={styles.control}>
        <span>Current choice</span>
        <input max={5} min={-1} onChange={(event) => setX(Number(event.target.value))} step={0.05} type="range" value={x} />
      </label>
      <GraphFrame xMax={5} xMin={-1} yMax={5} yMin={0}>
        <path className={styles.curve} d={pathFromPoints(curve, -1, 5, 0, 5)} />
        <path className={styles.highlightLine} d={pathFromPoints(tangent, -1, 5, 0, 5)} />
        <circle className={styles.pointAccent} cx={point.x} cy={point.y} r="5" />
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Current slope" value={slope.toFixed(2)} />
        <NumberRow label="Local hint" value={direction} />
      </div>
    </div>
  );
}

function VectorOperationsExplorer() {
  const [ax, setAx] = useState(2);
  const [ay, setAy] = useState(1);
  const [bx, setBx] = useState(1);
  const [by, setBy] = useState(3);
  const [scale, setScale] = useState(1);

  const sum = { x: ax + bx * scale, y: ay + by * scale };
  const vectors = [
    { point: { x: ax, y: ay }, className: styles.vectorLine },
    { point: { x: bx * scale, y: by * scale }, className: styles.curveMutedLine },
    { point: sum, className: styles.highlightLineSvg },
  ];
  const extent = Math.max(6, ...vectors.flatMap(({point}) => [Math.abs(point.x), Math.abs(point.y)])) + 1;

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Vector A x</span>
          <input max={5} min={-5} onChange={(event) => setAx(Number(event.target.value))} type="range" value={ax} />
        </label>
        <label className={styles.control}>
          <span>Vector A y</span>
          <input max={5} min={-5} onChange={(event) => setAy(Number(event.target.value))} type="range" value={ay} />
        </label>
        <label className={styles.control}>
          <span>Vector B x</span>
          <input max={5} min={-5} onChange={(event) => setBx(Number(event.target.value))} type="range" value={bx} />
        </label>
        <label className={styles.control}>
          <span>Vector B y</span>
          <input max={5} min={-5} onChange={(event) => setBy(Number(event.target.value))} type="range" value={by} />
        </label>
        <label className={styles.control}>
          <span>Scale B</span>
          <input max={2} min={-2} onChange={(event) => setScale(Number(event.target.value))} step={0.1} type="range" value={scale} />
        </label>
      </div>
      <GraphFrame xMax={extent} xMin={-extent} yMax={extent} yMin={-extent}>
        {vectors.map((vector, index) => {
          const start = scalePoint({ x: 0, y: 0 }, -extent, extent, -extent, extent);
          const end = scalePoint(vector.point, -extent, extent, -extent, extent);
          return <line className={vector.className} key={index} x1={start.x} x2={end.x} y1={start.y} y2={end.y} />;
        })}
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Scaled B" value={`(${(bx * scale).toFixed(1)}, ${(by * scale).toFixed(1)})`} />
        <NumberRow label="A + scaled B" value={`(${sum.x.toFixed(1)}, ${sum.y.toFixed(1)})`} />
      </div>
    </div>
  );
}

function DotProductExplorer() {
  const [angle, setAngle] = useState(35);
  const [lengthA, setLengthA] = useState(4);
  const [lengthB, setLengthB] = useState(3.4);

  const radians = (angle * Math.PI) / 180;
  const a = { x: lengthA, y: 0 };
  const b = { x: Math.cos(radians) * lengthB, y: Math.sin(radians) * lengthB };
  const dot = a.x * b.x + a.y * b.y;
  const projection = dot / lengthA;
  const origin = scalePoint({ x: 0, y: 0 }, -5, 5, -5, 5);
  const aEnd = scalePoint(a, -5, 5, -5, 5);
  const bEnd = scalePoint(b, -5, 5, -5, 5);

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Angle between vectors</span>
          <input max={180} min={0} onChange={(event) => setAngle(Number(event.target.value))} type="range" value={angle} />
        </label>
        <label className={styles.control}>
          <span>Length of A</span>
          <input max={5} min={1} onChange={(event) => setLengthA(Number(event.target.value))} step={0.1} type="range" value={lengthA} />
        </label>
        <label className={styles.control}>
          <span>Length of B</span>
          <input max={5} min={1} onChange={(event) => setLengthB(Number(event.target.value))} step={0.1} type="range" value={lengthB} />
        </label>
      </div>
      <GraphFrame xMax={5} xMin={-5} yMax={5} yMin={-5}>
        <line className={styles.vectorLine} x1={origin.x} x2={aEnd.x} y1={origin.y} y2={aEnd.y} />
        <line className={styles.highlightLineSvg} x1={origin.x} x2={bEnd.x} y1={origin.y} y2={bEnd.y} />
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Dot product" value={dot.toFixed(2)} />
        <NumberRow label="Projection of B onto A" value={projection.toFixed(2)} />
      </div>
    </div>
  );
}

function MatrixTransformExplorer() {
  const [a, setA] = useState(1.2);
  const [b, setB] = useState(0.2);
  const [c, setC] = useState(0.1);
  const [d, setD] = useState(1.1);
  const matrix: Matrix2D = [
    [a, b],
    [c, d],
  ];
  const square = [
    { x: 0, y: 0 },
    { x: 2, y: 0 },
    { x: 2, y: 2 },
    { x: 0, y: 2 },
    { x: 0, y: 0 },
  ];
  const transformed = square.map((point) => applyMatrix(matrix, point));
  const extent = Math.max(5, ...transformed.flatMap(point => [Math.abs(point.x), Math.abs(point.y)])) + 1;

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        {[
          { label: "a", value: a, setValue: setA },
          { label: "b", value: b, setValue: setB },
          { label: "c", value: c, setValue: setC },
          { label: "d", value: d, setValue: setD },
        ].map((item) => (
          <label className={styles.control} key={item.label}>
            <span>Matrix {item.label}</span>
            <input max={2} min={-1.5} onChange={(event) => item.setValue(Number(event.target.value))} step={0.1} type="range" value={item.value} />
          </label>
        ))}
      </div>
      <GraphFrame xMax={extent} xMin={-extent} yMax={extent} yMin={-extent}>
        <path className={styles.curveMuted} d={pathFromPoints(square, -extent, extent, -extent, extent)} />
        <path className={styles.curve} d={pathFromPoints(transformed, -extent, extent, -extent, extent)} />
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="First column" value={`(${a.toFixed(1)}, ${c.toFixed(1)})`} />
        <NumberRow label="Second column" value={`(${b.toFixed(1)}, ${d.toFixed(1)})`} />
      </div>
    </div>
  );
}

const transformPresets: Record<string, Matrix2D> = {
  "stretch-x": [
    [1.7, 0],
    [0, 1],
  ],
  rotate: [
    [0.87, -0.5],
    [0.5, 0.87],
  ],
  shear: [
    [1, 0.8],
    [0, 1],
  ],
};

function TransformComposerExplorer() {
  const [first, setFirst] = useState("stretch-x");
  const [second, setSecond] = useState("rotate");
  const shape = [
    { x: -1.2, y: -1.2 },
    { x: 1.2, y: -1.2 },
    { x: 1.2, y: 1.2 },
    { x: -1.2, y: 1.2 },
    { x: -1.2, y: -1.2 },
  ];

  const firstThenSecond = shape.map((point) => applyMatrix(transformPresets[second], applyMatrix(transformPresets[first], point)));
  const secondThenFirst = shape.map((point) => applyMatrix(transformPresets[first], applyMatrix(transformPresets[second], point)));

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>First transform</span>
          <select value={first} onChange={(event) => setFirst(event.target.value)}>
            <option value="stretch-x">Stretch x</option>
            <option value="rotate">Rotate</option>
            <option value="shear">Shear</option>
          </select>
        </label>
        <label className={styles.control}>
          <span>Second transform</span>
          <select value={second} onChange={(event) => setSecond(event.target.value)}>
            <option value="stretch-x">Stretch x</option>
            <option value="rotate">Rotate</option>
            <option value="shear">Shear</option>
          </select>
        </label>
      </div>
      <div className={styles.doubleGraph}>
        <GraphFrame xMax={5} xMin={-5} yMax={5} yMin={-5}>
          <path className={styles.curveMuted} d={pathFromPoints(firstThenSecond, -5, 5, -5, 5)} />
        </GraphFrame>
        <GraphFrame xMax={5} xMin={-5} yMax={5} yMin={-5}>
          <path className={styles.curve} d={pathFromPoints(secondThenFirst, -5, 5, -5, 5)} />
        </GraphFrame>
      </div>
      <p className={styles.helperText}>Left: first then second. Right: second then first.</p>
    </div>
  );
}

function BasisEigenExplorer() {
  const [mode, setMode] = useState<"basis" | "stable">("basis");
  const [ux, setUx] = useState(2);
  const [uy, setUy] = useState(1);
  const [vx, setVx] = useState(1);
  const [vy, setVy] = useState(2);
  const [angle, setAngle] = useState(0);
  const [preset, setPreset] = useState<"stretch" | "shear">("stretch");
  const matrices: Record<"stretch" | "shear", Matrix2D> = {
    stretch: [
      [1.8, 0],
      [0, 0.7],
    ],
    shear: [
      [1.4, 0.7],
      [0, 1],
    ],
  };
  const matrix = matrices[preset];
  const determinant = ux * vy - uy * vx;
  const candidate = {
    x: 3 * Math.cos((angle * Math.PI) / 180),
    y: 3 * Math.sin((angle * Math.PI) / 180),
  };
  const transformed = applyMatrix(matrix, candidate);
  const candidateAngle = Math.atan2(candidate.y, candidate.x);
  const transformedAngle = Math.atan2(transformed.y, transformed.x);
  const angleDiff = Math.abs(candidateAngle - transformedAngle);
  const stable = angleDiff < 0.16 || Math.abs(angleDiff - Math.PI) < 0.16;

  return (
    <div className={styles.panel}>
      <div className={styles.buttonRow}>
        <button className={`${styles.choiceButton} ${mode === "basis" ? styles.choiceButtonActive : ""}`} onClick={() => setMode("basis")} type="button">
          Basis view
        </button>
        <button className={`${styles.choiceButton} ${mode === "stable" ? styles.choiceButtonActive : ""}`} onClick={() => setMode("stable")} type="button">
          Stable direction view
        </button>
      </div>

      {mode === "basis" ? (
        <>
          <div className={styles.controlsGrid}>
            <label className={styles.control}>
              <span>u x</span>
              <input max={4} min={-4} onChange={(event) => setUx(Number(event.target.value))} type="range" value={ux} />
            </label>
            <label className={styles.control}>
              <span>u y</span>
              <input max={4} min={-4} onChange={(event) => setUy(Number(event.target.value))} type="range" value={uy} />
            </label>
            <label className={styles.control}>
              <span>v x</span>
              <input max={4} min={-4} onChange={(event) => setVx(Number(event.target.value))} type="range" value={vx} />
            </label>
            <label className={styles.control}>
              <span>v y</span>
              <input max={4} min={-4} onChange={(event) => setVy(Number(event.target.value))} type="range" value={vy} />
            </label>
          </div>
          <GraphFrame xMax={5} xMin={-5} yMax={5} yMin={-5}>
            {[
              { x: ux, y: uy, className: styles.vectorLine },
              { x: vx, y: vy, className: styles.highlightLineSvg },
            ].map((vector, index) => {
              const start = scalePoint({ x: 0, y: 0 }, -5, 5, -5, 5);
              const end = scalePoint(vector, -5, 5, -5, 5);
              return <line className={vector.className} key={index} x1={start.x} x2={end.x} y1={start.y} y2={end.y} />;
            })}
          </GraphFrame>
          <NumberRow label="Determinant / area clue" value={determinant.toFixed(2)} />
        </>
      ) : (
        <>
          <div className={styles.controlsGrid}>
            <label className={styles.control}>
              <span>Transformation preset</span>
              <select value={preset} onChange={(event) => setPreset(event.target.value as "stretch" | "shear")}>
                <option value="stretch">Stretch</option>
                <option value="shear">Shear</option>
              </select>
            </label>
            <label className={styles.control}>
              <span>Candidate direction angle</span>
              <input max={180} min={0} onChange={(event) => setAngle(Number(event.target.value))} type="range" value={angle} />
            </label>
          </div>
          <GraphFrame xMax={5} xMin={-5} yMax={5} yMin={-5}>
            {[
              { point: candidate, className: styles.vectorLine },
              { point: transformed, className: styles.highlightLineSvg },
            ].map((vector, index) => {
              const start = scalePoint({ x: 0, y: 0 }, -5, 5, -5, 5);
              const end = scalePoint(vector.point, -5, 5, -5, 5);
              return <line className={vector.className} key={index} x1={start.x} x2={end.x} y1={start.y} y2={end.y} />;
            })}
          </GraphFrame>
          <NumberRow label="Stable direction?" value={stable ? "Almost yes" : "Not yet"} />
        </>
      )}
    </div>
  );
}

function LocalLinearViewExplorer() {
  const [x, setX] = useState(2);
  const [y, setY] = useState(1.2);
  const grad = { x: 0.24 * x, y: 0.34 * y };
  const contours = [1, 2, 3].map((r) => ({ rx: 32 * r, ry: 22 * r }));
  const center = { x: plot.width / 2, y: plot.height / 2 };
  const point = { x: center.x + x * 18, y: center.y - y * 18 };
  const arrowEnd = { x: point.x + grad.x * 60, y: point.y - grad.y * 60 };

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Horizontal position</span>
          <input max={4} min={-4} onChange={(event) => setX(Number(event.target.value))} step={0.1} type="range" value={x} />
        </label>
        <label className={styles.control}>
          <span>Vertical position</span>
          <input max={4} min={-4} onChange={(event) => setY(Number(event.target.value))} step={0.1} type="range" value={y} />
        </label>
      </div>
      <svg className={styles.graph} viewBox={`0 0 ${plot.width} ${plot.height}`} role="img" aria-label="Contour map with local gradient">
        <rect className={styles.graphBackdrop} height={plot.height} rx="22" width={plot.width} />
        {contours.map((contour) => (
          <ellipse
            className={styles.contour}
            cx={center.x}
            cy={center.y}
            key={`${contour.rx}-${contour.ry}`}
            rx={contour.rx}
            ry={contour.ry}
          />
        ))}
        <circle className={styles.pointAccent} cx={point.x} cy={point.y} r="6" />
        <line className={styles.highlightLineSvg} x1={point.x} x2={arrowEnd.x} y1={point.y} y2={arrowEnd.y} />
      </svg>
      <div className={styles.numberGrid}>
        <NumberRow label="Gradient" value={`(${grad.x.toFixed(2)}, ${grad.y.toFixed(2)})`} />
        <NumberRow label="Local idea" value="Near this point, the surface behaves almost linearly." />
      </div>
    </div>
  );
}

function GradientFitExplorer() {
  const [slope, setSlope] = useState(0.6);
  const [intercept, setIntercept] = useState(1.2);
  const data = [
    { x: 0.5, y: 1.4 },
    { x: 1.2, y: 2 },
    { x: 2.2, y: 2.6 },
    { x: 3.1, y: 3.3 },
    { x: 4, y: 3.8 },
  ];
  const line = samplePoints((xValue) => slope * xValue + intercept, 0, 4.5, 24);
  const error = data.reduce((sum, point) => sum + (slope * point.x + intercept - point.y) ** 2, 0) / data.length;
  const gradSlope = (2 / data.length) * data.reduce((sum, point) => sum + (slope * point.x + intercept - point.y) * point.x, 0);
  const gradIntercept = (2 / data.length) * data.reduce((sum, point) => sum + (slope * point.x + intercept - point.y), 0);

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Line slope</span>
          <input max={1.5} min={-0.2} onChange={(event) => setSlope(Number(event.target.value))} step={0.05} type="range" value={slope} />
        </label>
        <label className={styles.control}>
          <span>Line intercept</span>
          <input max={3} min={0} onChange={(event) => setIntercept(Number(event.target.value))} step={0.05} type="range" value={intercept} />
        </label>
      </div>
      <GraphFrame xMax={4.5} xMin={0} yMax={5} yMin={0}>
        <path className={styles.curve} d={pathFromPoints(line, 0, 4.5, 0, 5)} />
        {data.map((point) => {
          const scaled = scalePoint(point, 0, 4.5, 0, 5);
          return <circle className={styles.pointAccent} cx={scaled.x} cy={scaled.y} key={`${point.x}-${point.y}`} r="5" />;
        })}
      </GraphFrame>
      <div className={styles.numberGrid}>
        <NumberRow label="Average squared error" value={error.toFixed(3)} />
        <NumberRow label="Suggested nudge" value={`slope ${gradSlope > 0 ? "down" : "up"}, intercept ${gradIntercept > 0 ? "down" : "up"}`} />
      </div>
    </div>
  );
}

function DynamicsSandbox() {
  const reducedMotion = useReducedMotion();
  const [preset, setPreset] = useState<"spiral" | "settle" | "stretch">("spiral");
  const [x, setX] = useState(2.4);
  const [y, setY] = useState(0.8);

  const matrices: Record<typeof preset, Matrix2D> = {
    spiral: [
      [0.88, -0.28],
      [0.28, 0.88],
    ],
    settle: [
      [0.82, 0.12],
      [-0.08, 0.76],
    ],
    stretch: [
      [1.1, 0.12],
      [0.02, 0.94],
    ],
  };
  const matrix = matrices[preset];
  const points: Point[] = [];
  let current = { x, y };
  for (let index = 0; index < 18; index += 1) {
    points.push(current);
    current = applyMatrix(matrix, current);
  }

  const animationStyle = reducedMotion ? undefined : { animationDuration: "900ms" };

  return (
    <div className={styles.panel}>
      <div className={styles.controlsGrid}>
        <label className={styles.control}>
          <span>Behavior preset</span>
          <select value={preset} onChange={(event) => setPreset(event.target.value as typeof preset)}>
            <option value="spiral">Spiral inward</option>
            <option value="settle">Settle to center</option>
            <option value="stretch">Runaway stretch</option>
          </select>
        </label>
        <label className={styles.control}>
          <span>Initial x</span>
          <input max={3} min={-3} onChange={(event) => setX(Number(event.target.value))} step={0.1} type="range" value={x} />
        </label>
        <label className={styles.control}>
          <span>Initial y</span>
          <input max={3} min={-3} onChange={(event) => setY(Number(event.target.value))} step={0.1} type="range" value={y} />
        </label>
      </div>
      <GraphFrame xMax={5} xMin={-5} yMax={5} yMin={-5}>
        <path className={styles.curve} d={pathFromPoints(points, -5, 5, -5, 5)} style={animationStyle} />
      </GraphFrame>
      <p className={styles.helperText}>
        Each step applies the same transformation again. Repetition is where long-run behavior begins to show itself.
      </p>
    </div>
  );
}

function FallbackPanel() {
  return <div className={styles.panel}>This interactive is still being prepared.</div>;
}

export function InteractiveBlockRenderer({ interactiveId }: { interactiveId: InteractiveId }) {
  switch (interactiveId) {
    case "function-machine":
      return <FunctionMachineExplorer />;
    case "graph-story":
      return <GraphStoryExplorer />;
    case "vector-playground":
      return <VectorPlayground />;
    case "secant-slope":
      return <SecantSlopeExplorer />;
    case "derivative-viewer":
      return <DerivativeViewer />;
    case "accumulation-builder":
      return <AccumulationBuilder />;
    case "rate-area-link":
      return <RateAreaLink />;
    case "growth-tuner":
      return <GrowthTuner />;
    case "optimization-explorer":
      return <OptimizationExplorer />;
    case "vector-operations":
      return <VectorOperationsExplorer />;
    case "dot-product":
      return <DotProductExplorer />;
    case "matrix-transform":
      return <MatrixTransformExplorer />;
    case "transform-composer":
      return <TransformComposerExplorer />;
    case "basis-eigen":
      return <BasisEigenExplorer />;
    case "local-linear-view":
      return <LocalLinearViewExplorer />;
    case "gradient-fit":
      return <GradientFitExplorer />;
    case "dynamics-sandbox":
      return <DynamicsSandbox />;
    default:
      return <FallbackPanel />;
  }
}
