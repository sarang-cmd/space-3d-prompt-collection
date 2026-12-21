import { useEffect, useMemo, useRef } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { AnimatePresence, motion } from "motion/react";
import PromptRow from "./PromptRow.jsx";
import { IconClose, IconSearch, IconSort } from "./Icons.jsx";

const SORTS = [
  { id: "order", label: "Collection order" },
  { id: "az", label: "Title, A to Z" },
  { id: "longest", label: "Longest first" },
  { id: "shortest", label: "Shortest first" }
];

export default function Collection({ collection, view, update, clearFilters, speech, voice, onVoice, notify }) {
  const { prompts, meta } = collection;
  const searchRef = useRef(null);

  const tokens = useMemo(
    () => view.q.toLowerCase().split(/\s+/).filter(Boolean),
    [view.q]
  );

  const filtered = useMemo(() => {
    const list = prompts.filter((p) => {
      if (view.category !== "all" && p.category !== view.category) return false;
      if (view.tag && !p.tags.includes(view.tag)) return false;
      if (tokens.length) {
        const haystack = `${p.title} ${p.description} ${p.categoryLabel} ${p.tags.join(" ")} ${p.prompt}`.toLowerCase();
        for (const t of tokens) if (!haystack.includes(t)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (view.sort === "az") sorted.sort((a, b) => a.title.localeCompare(b.title));
    if (view.sort === "longest") sorted.sort((a, b) => b.chars - a.chars);
    if (view.sort === "shortest") sorted.sort((a, b) => a.chars - b.chars);
    return sorted;
  }, [prompts, view.category, view.tag, view.sort, tokens]);

  // Tags offered for the current category, with counts.
  const availableTags = useMemo(() => {
    const pool = prompts.filter((p) => view.category === "all" || p.category === view.category);
    const counts = new Map();
    for (const p of pool) for (const t of p.tags) counts.set(t, (counts.get(t) || 0) + 1);
    return meta.tags.filter((t) => counts.has(t)).map((t) => [t, counts.get(t)]);
  }, [prompts, meta.tags, view.category]);

  // If the open prompt is filtered out, close it so the URL stays truthful.
  useEffect(() => {
    if (!view.open) return;
    const stillVisible = filtered.some((p) => String(p.id) === view.open);
    if (!stillVisible) update({ open: "" });
  }, [filtered, view.open, update]);

  // "/" focuses the search field, Escape clears it.
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || document.activeElement?.isContentEditable;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        document.getElementById("collection")?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => searchRef.current?.focus(), 350);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hasFilters = Boolean(view.q || view.category !== "all" || view.tag || view.sort !== "order");
  const activeCount = [view.q, view.category !== "all", view.tag, view.sort !== "order"].filter(Boolean).length;

  return (
    <section className="section collection" id="collection">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow"><span className="eyebrow-num">01</span> Collection</p>
          <h2 className="section-title">The thirty prompts</h2>
          <p className="section-lede">
            Every prompt is shown in full, in collection order. Open one to read it, copy it in one
            click, or hear it read aloud. Search, filters and the open prompt live in the URL, so any
            view can be shared.
          </p>
        </div>

        <div className="toolbar" role="search" aria-label="Filter prompts">
          <div className="toolbar-row">
            <div className="search">
              <IconSearch className="search-icon" />
              <input
                ref={searchRef}
                id="prompt-search"
                type="search"
                value={view.q}
                placeholder="Search titles, text, tags or physics terms"
                aria-label="Search prompts"
                onChange={(e) => update({ q: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    update({ q: "" });
                    e.currentTarget.blur();
                  }
                }}
              />
              {view.q ? (
                <button type="button" className="search-clear" onClick={() => update({ q: "" })} aria-label="Clear search">
                  <IconClose width={14} height={14} />
                </button>
              ) : (
                <kbd className="search-kbd" aria-hidden="true">/</kbd>
              )}
            </div>

            <label className="sort">
              <IconSort />
              <span className="sr-only">Sort prompts</span>
              <select value={view.sort} onChange={(e) => update({ sort: e.target.value })}>
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>
          </div>

          <ToggleGroup.Root
            className="segments"
            type="single"
            value={view.category}
            aria-label="Filter by category"
            onValueChange={(value) => {
              if (!value) return;
              update({ category: value, tag: "" });
            }}
          >
            <ToggleGroup.Item className="segment" value="all">
              All <span className="segment-count">{meta.total}</span>
            </ToggleGroup.Item>
            {meta.categories.map((c) => (
              <ToggleGroup.Item className="segment" value={c.slug} key={c.slug}>
                {c.short} <span className="segment-count">{c.count}</span>
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>

          <div className="tagbar">
            <span className="tagbar-label">Tags</span>
            <div className="tagbar-list">
              {availableTags.map(([tag, count]) => (
                <button
                  type="button"
                  key={tag}
                  className={`tag tag-btn ${view.tag === tag ? "is-on" : ""}`}
                  aria-pressed={view.tag === tag}
                  onClick={() => update({ tag: view.tag === tag ? "" : tag })}
                >
                  {tag} <span className="tag-count">{count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="results-bar">
            <p className="results-count" role="status" aria-live="polite">
              <strong>{filtered.length}</strong> of {meta.total} prompts
              {view.category !== "all" && <> in <em>{meta.categories.find((c) => c.slug === view.category)?.label}</em></>}
              {view.tag && <> tagged <em>{view.tag}</em></>}
              {view.q && <> matching <em>&ldquo;{view.q}&rdquo;</em></>}
            </p>
            {hasFilters && (
              <button type="button" className="text-btn" onClick={clearFilters}>
                Clear {activeCount > 1 ? `${activeCount} filters` : "filter"} <IconClose width={12} height={12} />
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <motion.div className="empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="empty-title">No prompt matches this view.</p>
            <p className="empty-text">
              Try a broader word, such as &ldquo;black hole&rdquo;, &ldquo;shader&rdquo;, &ldquo;neutron star&rdquo; or &ldquo;dust&rdquo;.
            </p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>Reset all filters</button>
          </motion.div>
        ) : (
          <ul className="prompt-list-wrap">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((p, i) => (
                <PromptRow
                  key={p.id}
                  prompt={p}
                  index={i}
                  open={view.open === String(p.id)}
                  onToggle={(id) => update({ open: id })}
                  speech={speech}
                  voice={voice}
                  onVoice={onVoice}
                  notify={notify}
                />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </section>
  );
}
