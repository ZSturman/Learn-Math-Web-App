"use client";

import { useMemo, useState } from "react";

import type { GlossaryTerm } from "@/lib/types";

import styles from "./GlossaryExplorer.module.css";

export function GlossaryExplorer({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return terms;
    }

    return terms.filter((term) =>
      [term.term, term.plainEnglish, term.beforeNotation, term.afterNotation]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [query, terms]);

  return (
    <div className={styles.wrapper}>
      <label className={styles.searchLabel} htmlFor="glossary-search">
        Search the glossary
      </label>
      <input
        id="glossary-search"
        className={styles.search}
        type="search"
        aria-describedby="glossary-results"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try derivative, vector, matrix, approximation..."
      />
      <p id="glossary-results" role="status">
        {filtered.length ? `${filtered.length} terms found.` : 'No terms found. Try another word or clear the search.'}
      </p>
      {query && (
        <button className="button-secondary" type="button" onClick={() => setQuery('')}>
          Clear search
        </button>
      )}
      <div className={styles.grid}>
        {filtered.map((term) => (
          <article className={styles.card} id={term.slug} key={term.slug}>
            <p className={styles.termLabel}>Term</p>
            <h2>{term.term}</h2>
            <p>{term.plainEnglish}</p>
            <div className={styles.note}>
              <strong>Before notation</strong>
              <p>{term.beforeNotation}</p>
            </div>
            <div className={styles.note}>
              <strong>After notation</strong>
              <p>{term.afterNotation}</p>
            </div>
            <div className={styles.note}>
              <strong>Gentle reminder</strong>
              <p>{term.gentleReminder}</p>
            </div>
            <div className={styles.linkRow}>
              {term.relatedLessons.map((lesson) => (
                <a href={lesson.href} key={lesson.href}>
                  {lesson.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
