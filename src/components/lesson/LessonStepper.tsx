"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/useReducedMotion";
import type { LessonBlock } from "@/lib/types";

import { renderBlock } from "./renderBlock";
import styles from "./LessonStepper.module.css";

interface LessonStepperProps {
  blocks: LessonBlock[];
  onFinish: () => void;
}

export function LessonStepper({ blocks, onFinish }: LessonStepperProps) {
  const prefersReducedMotion = useReducedMotion();
  // First client render must match the static export; restore the URL after hydration.
  const [currentStep, setCurrentStep] = useState(0);
  const [hashReady, setHashReady] = useState(false);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [animating, setAnimating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalSteps = blocks.length;
  const recapIndex = blocks.findIndex((b) => b.type === "recap");
  const isLastStep = currentStep === totalSteps - 1;

  useEffect(() => {
    const match = window.location.hash.match(/^#step-(\d+)$/);
    if (match) {
      const parsed = parseInt(match[1], 10) - 1;
      if (parsed >= 0 && parsed < blocks.length) setCurrentStep(parsed);
    }
    setHashReady(true);
  }, [blocks.length]);

  // Do not overwrite the incoming deep link before restoring it.
  useEffect(() => {
    if (!hashReady) return;
    const newHash = `#step-${currentStep + 1}`;
    if (window.location.hash !== newHash) {
      window.history.replaceState(null, "", newHash);
    }
  }, [currentStep, hashReady]);

  // Listen for popstate (browser back/forward)
  useEffect(() => {
    function onHashChange() {
      const match = window.location.hash.match(/^#step-(\d+)$/);
      if (match) {
        const parsed = parseInt(match[1], 10) - 1;
        if (parsed >= 0 && parsed < blocks.length) {
          setDirection(parsed > currentStep ? "forward" : "back");
          setCurrentStep(parsed);
        }
      }
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [blocks.length, currentStep]);

  const goTo = useCallback(
    (step: number, dir: "forward" | "back") => {
      if (step < 0 || step >= totalSteps) return;
      setDirection(dir);
      if (!prefersReducedMotion) {
        setAnimating(true);
        requestAnimationFrame(() => {
          setTimeout(() => setAnimating(false), 280);
        });
      }
      setCurrentStep(step);
      contentRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    },
    [totalSteps, prefersReducedMotion],
  );

  const handleNext = useCallback(() => {
    if (isLastStep) {
      onFinish();
    } else {
      goTo(currentStep + 1, "forward");
    }
  }, [currentStep, isLastStep, goTo, onFinish]);

  const handleBack = useCallback(() => {
    goTo(currentStep - 1, "back");
  }, [currentStep, goTo]);

  const handleSkipToRecap = useCallback(() => {
    if (recapIndex >= 0) {
      goTo(recapIndex, "forward");
    }
  }, [recapIndex, goTo]);

  // Keyboard navigation
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || (e.target instanceof Element && e.target.closest('[role="dialog"], [contenteditable="true"]'))) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleBack();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handleBack]);

  const animClass = animating
    ? direction === "forward"
      ? styles.slideInForward
      : styles.slideInBack
    : "";

  return (
    <div className={styles.stepper} ref={contentRef}>
      <div className={`${styles.stepContent} ${animClass}`} key={currentStep}>
        {renderBlock(blocks[currentStep])}
      </div>

      <nav className={styles.navBar} aria-label="Lesson navigation">
        <button
          className={styles.navButton}
          disabled={currentStep === 0}
          onClick={handleBack}
          type="button"
        >
          ← Back
        </button>

        <div className={styles.progress}>
          <span className={styles.progressText}>
            {currentStep + 1} of {totalSteps}
          </span>
          <div className={styles.dots} aria-hidden="true">
            {blocks.map((_, i) => (
              <span
                className={`${styles.dot} ${i === currentStep ? styles.dotActive : ""} ${i < currentStep ? styles.dotDone : ""}`}
                key={i}
              />
            ))}
          </div>
        </div>

        <div className={styles.navRight}>
          {recapIndex >= 0 && currentStep < recapIndex && (
            <button
              className={styles.skipLink}
              onClick={handleSkipToRecap}
              type="button"
            >
              Skip to recap
            </button>
          )}
          <button
            className={`${styles.navButton} ${styles.navButtonPrimary}`}
            onClick={handleNext}
            type="button"
          >
            {isLastStep ? "Finish" : "Next →"}
          </button>
        </div>
      </nav>
    </div>
  );
}
