/**
 * Chicago-style title case for UI headings and labels.
 *
 * - Capitalises the first and last word and all major words.
 * - Keeps articles, coordinating conjunctions and prepositions of four letters
 *   or fewer lowercase (unless first or last).
 * - Capitalises both halves of hyphenated words.
 * - Leaves "&", acronyms and words that already contain capitals alone.
 *
 * Only use on headings, labels and titles, never on body copy.
 */
const MINOR_WORDS = new Set([
  "a", "an", "the",
  "and", "but", "or", "nor", "for", "so", "yet",
  "to", "of", "in", "on", "at", "by", "with", "from", "into", "onto", "up", "via", "as",
  "off", "out", "per", "over", "upon", "than",
]);

function capitaliseWord(word: string): string {
  if (!word) return word;
  // Preserve acronyms and mixed-case words (e.g. "FAQ", "iPhone", "WhatsApp").
  if (/[A-Z]/.test(word.slice(1))) return word;
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatCore(core: string, forceCapital: boolean): string {
  if (!core || !/[A-Za-z]/.test(core)) return core;
  if (core.includes("-")) return core.split("-").map(capitaliseWord).join("-");
  if (!forceCapital && MINOR_WORDS.has(core.toLowerCase())) return core.toLowerCase();
  return capitaliseWord(core);
}

export function toTitleCase(input: string): string {
  if (!input) return input;
  const tokens = input.split(/(\s+)/);
  const wordIdx = tokens.reduce<number[]>((acc, t, i) => (i % 2 === 0 && t !== "" ? [...acc, i] : acc), []);
  const lastWord = wordIdx[wordIdx.length - 1];
  let startOfSegment = true;

  return tokens
    .map((token, i) => {
      if (i % 2 === 1 || token === "") return token;
      const match = token.match(/^([^A-Za-z0-9&]*)(.*?)([^A-Za-z0-9&]*)$/);
      const [, lead, core, trail] = match ?? ["", "", token, ""];
      const force = startOfSegment || i === lastWord;
      const out = lead + formatCore(core, force) + trail;
      // A colon, dash, pipe or sentence stop starts a new segment.
      startOfSegment = /[:!?|]$/.test(token) || /^[—–|]+$/.test(token);
      return out;
    })
    .join("");
}
