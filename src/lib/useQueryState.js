import { useCallback, useEffect, useState } from "react";

// Reads and writes the view state in the URL query string. Every change uses
// history.replaceState so the back button is not flooded, and popstate and
// hashchange are handled so shared links restore the exact view.

function readQuery() {
  const params = new URLSearchParams(window.location.search);
  return {
    q: params.get("q") || "",
    category: params.get("category") || "all",
    tag: params.get("tag") || "",
    sort: params.get("sort") || "order",
    open: params.get("open") || ""
  };
}

export function useViewState() {
  const [view, setView] = useState(readQuery);

  useEffect(() => {
    const onPop = () => setView(readQuery());
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  const update = useCallback((patch) => {
    setView((prev) => {
      const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
      const params = new URLSearchParams();
      if (next.q) params.set("q", next.q);
      if (next.category && next.category !== "all") params.set("category", next.category);
      if (next.tag) params.set("tag", next.tag);
      if (next.sort && next.sort !== "order") params.set("sort", next.sort);
      if (next.open) params.set("open", next.open);
      const query = params.toString();
      const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
      window.history.replaceState(null, "", url);
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => {
    update({ q: "", category: "all", tag: "", sort: "order" });
  }, [update]);

  return [view, update, clearFilters];
}
