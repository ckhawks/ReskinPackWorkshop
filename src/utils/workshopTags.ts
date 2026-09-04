/**
 * Workshop tag hygiene.
 *
 * Steam rejects the whole SubmitItemUpdate call with "a parameter is invalid"
 * (k_EResultInvalidParam) if any tag is empty or contains a comma, so every tag
 * list has to be cleaned before it reaches the native layer. Empty tags are
 * easy to acquire without noticing: Steam returns an untagged item's tags as a
 * single empty string, which the "load from Steam" button used to copy straight
 * into the editor.
 */

/** Steam's per-tag character limit. */
export const WORKSHOP_TAG_MAX_LENGTH = 255;

/**
 * Trim tags, drop the ones Steam won't accept, and de-duplicate
 * case-insensitively while keeping the first spelling and the original order.
 */
export function sanitizeWorkshopTags(tags: unknown): string[] {
  if (!Array.isArray(tags)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of tags) {
    if (typeof raw !== "string") continue;
    // Commas are the separator in Steam's tag string, so a tag can't contain one.
    const tag = raw.replace(/,/g, " ").trim().slice(0, WORKSHOP_TAG_MAX_LENGTH);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(tag);
  }
  return out;
}
