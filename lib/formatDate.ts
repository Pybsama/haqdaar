/**
 * Renders a rule file's `checkedOn` date in the reader's own language and calendar
 * conventions: "19 Aug 2026", "19 अगस्त 2026", "19 ஆகஸ்ட் 2026".
 *
 * The raw ISO string was leaking to the screen. A date written `2026-08-19` is a
 * developer's format — it is not how anyone reads a date aloud, and for a reader with
 * limited literacy it is four numbers with punctuation rather than a month they recognise.
 *
 * Falls back to the input untouched if it cannot be parsed, so a malformed rule file shows
 * something honest rather than "Invalid Date".
 */
export function formatCheckedOn(iso: string, langCode: string): string {
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;

  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  };

  try {
    // An unsupported locale silently uses the browser's default date order.
    if (Intl.DateTimeFormat.supportedLocalesOf(langCode).length) {
      const date = new Intl.DateTimeFormat(langCode, options).format(parsed);
      // Some browsers accept the locale but use placeholders like M08 for months.
      if (!/M\d{2}/.test(date)) return date;
    }
  } catch {
    // Invalid locale tags throw instead of returning an empty list.
  }
  return new Intl.DateTimeFormat("en-IN", options).format(parsed);
}
