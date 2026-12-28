import { afterEach, describe, it, expect, vi } from "vitest";
import { formatCheckedOn } from "@/lib/formatDate";

describe("formatCheckedOn", () => {
  it("renders a readable date rather than the ISO string", () => {
    const out = formatCheckedOn("2026-08-19", "en-IN");
    expect(out).not.toBe("2026-08-19");
    expect(out).toMatch(/19/);
    expect(out).toMatch(/2026/);
  });

  it("renders in the reader's own script", () => {
    const hindi = formatCheckedOn("2026-08-19", "hi-IN");
    // Devanagari month name, not a Latin one.
    expect(hindi).toMatch(/[ऀ-ॿ]/);
  });

  it("does not shift the day across a timezone boundary", () => {
    // Parsed as UTC and formatted as UTC: a date-only value must not become the 18th.
    expect(formatCheckedOn("2026-08-19", "en-IN")).toMatch(/\b19\b/);
    expect(formatCheckedOn("2026-01-01", "en-IN")).toMatch(/\b1\b/);
  });

  it("returns the input unchanged when it cannot be parsed", () => {
    expect(formatCheckedOn("not-a-date", "en-IN")).toBe("not-a-date");
  });

  describe("with limited browser locale data", () => {
    afterEach(() => vi.unstubAllGlobals());

    it.each(["pa-IN", "or-IN", "as-IN"])("uses a day-first English date for %s", (lang) => {
      class BrowserDateTimeFormat {
        static supportedLocalesOf(locale: string) {
          return ["or-IN", "as-IN"].includes(locale) ? [] : [locale];
        }

        constructor(private locale: string) {}

        format() {
          if (this.locale === "pa-IN") return "2026 M08 19";
          return this.locale === "en-IN" ? "19 Aug 2026" : "Aug 19, 2026";
        }
      }
      vi.stubGlobal("Intl", { DateTimeFormat: BrowserDateTimeFormat });

      expect(formatCheckedOn("2026-08-19", lang)).toBe("19 Aug 2026");
    });
  });

  it("falls back to English for an unknown locale rather than throwing", () => {
    expect(() => formatCheckedOn("2026-08-19", "zz-ZZ-nonsense")).not.toThrow();
  });
});
