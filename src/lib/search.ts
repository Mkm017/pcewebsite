import type { SearchEntry } from "@/types/content";

const normalise = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Ranks entries against a query. Every word must match somewhere; matches in the title
 * count most, then keywords, then the description. Small, dependency-free and good enough
 * for a few dozen entries; replace with a real search service if the site grows large.
 */
export function searchEntries(entries: SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const words = normalise(query).split(" ").filter(Boolean);
  if (words.length === 0) return [];

  return entries
    .map((entry) => {
      const title = normalise(entry.title);
      const keywords = normalise((entry.keywords ?? []).join(" "));
      const description = normalise(entry.description);
      let score = 0;
      for (const word of words) {
        if (title.startsWith(word)) score += 12;
        else if (title.split(" ").some((part) => part.startsWith(word))) score += 8;
        else if (title.includes(word)) score += 6;
        else if (keywords.split(" ").some((part) => part.startsWith(word))) score += 4;
        else if (description.includes(word)) score += 2;
        else return { entry, score: 0 };
      }
      return { entry, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.length - b.entry.title.length)
    .slice(0, limit)
    .map((result) => result.entry);
}
