import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import SkipLink from "@/components/SkipLink";

afterEach(cleanup);

it("moves focus to the content without adding a hash entry and keeps a no-script link", () => {
  render(
    <>
      <SkipLink />
      <main id="main" tabIndex={-1} />
    </>
  );
  const link = screen.getByRole("link", { name: "Skip to content" });
  expect(link.getAttribute("href")).toBe("#main");
  link.focus();
  expect(fireEvent.click(link)).toBe(false);
  expect(document.activeElement).toBe(screen.getByRole("main"));
});
