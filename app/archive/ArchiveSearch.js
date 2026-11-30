"use client";

import { useState } from "react";

function words(text) {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
}

function excerpt(text, terms) {
  if (text.length <= 200) return text;
  const first = text.toLowerCase().indexOf(terms[0]);
  const start = Math.max(0, text.lastIndexOf(" ", Math.max(0, first - 55)));
  const end = text.indexOf(" ", start + 175);
  return (start ? "…" : "") + text.slice(start, end < 0 ? undefined : end).trim() +
    (end < 0 ? "" : "…");
}

function search(posts, terms) {
  if (!terms.length) return [];
  const matches = (text) => {
    const tokens = new Set(words(text));
    return terms.every((term) => tokens.has(term));
  };
  return posts.flatMap(({ href, title, passages }) => {
    const passage = passages.find(({ text }) => matches(text));
    if (passage) {
      return [{ title, href: href + "#" + passage.id, snippet: excerpt(passage.text, terms) }];
    }
    return matches(title) ? [{ title, href }] : [];
  });
}

export default function ArchiveSearch({ posts, children }) {
  const [query, setQuery] = useState("");
  const active = Boolean(query.trim());
  const results = active ? search(posts, words(query)) : [];

  return (
    <>
      <div className="archive-search" role="search">
        <label htmlFor="essay-search">Search the archive</label>
        <input id="essay-search" type="search" value={query}
          onChange={(event) => setQuery(event.target.value)} />
        <span className="sr-only" role="status">
          {active && `${results.length} matching essays`}
        </span>
      </div>
      {active ? (
        <div className="archive-search-results">
          {results.length ? results.map(({ title, href, snippet }) => (
            <a key={href} href={href} className="post-card">
              <h2 className="post-card-title">{title}</h2>
              {snippet && <p className="archive-source-description">{snippet}</p>}
            </a>
          )) : <p>No essays match.</p>}
        </div>
      ) : children}
    </>
  );
}
