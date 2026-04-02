"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";

import type { GlossaryTerm } from "@/lib/types";

import styles from "./LessonDrawer.module.css";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  trackLabel: string;
  trackHref: string;
  glossary: GlossaryTerm[];
  nextLessons: Array<{ title: string; href: string }>;
  lessonMeta: {
    summary: string;
    whyItMatters: string;
    time: string;
    difficulty: string;
  };
}

export function LessonDrawer({
  open,
  onClose,
  trackLabel,
  trackHref,
  glossary,
  nextLessons,
  lessonMeta,
}: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus trap + Escape to close
  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Prevent background scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Lesson resources"
    >
      <div className={styles.drawer} ref={drawerRef}>
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>Resources</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            ref={closeRef}
            type="button"
            aria-label="Close resources"
          >
            ✕
          </button>
        </div>

        <div className={styles.drawerBody}>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>About this lesson</h3>
            <p>{lessonMeta.summary}</p>
            <p className={styles.whyItMatters}>{lessonMeta.whyItMatters}</p>
            <div className={styles.metaTags}>
              <span className={styles.metaTag}>{lessonMeta.time}</span>
              <span className={styles.metaTag}>{lessonMeta.difficulty}</span>
            </div>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Keep your bearings</h3>
            <div className={styles.linkColumn}>
              <Link href={trackHref}>← Back to {trackLabel}</Link>
              <Link href="/roadmap">Open the roadmap</Link>
              <Link href="/how-to-use">See how this site works</Link>
              <Link href="/glossary">Browse the glossary</Link>
            </div>
          </section>

          {glossary.length > 0 && (
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Key words nearby</h3>
              <div className={styles.tagCloud}>
                {glossary.map((term) => (
                  <Link
                    className={styles.tag}
                    href={`/glossary#${term.slug}`}
                    key={term.slug}
                    onClick={onClose}
                  >
                    {term.term}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {nextLessons.length > 0 && (
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Where to go next</h3>
              <div className={styles.linkColumn}>
                {nextLessons.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.title}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
