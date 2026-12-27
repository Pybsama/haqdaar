import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ThemeToggle from "@/components/ThemeToggle";

afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.theme;
  vi.unstubAllGlobals();
});

it("names the theme the button switches to without announcing a pressed state", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener() {},
    removeEventListener() {},
  }));
  vi.stubGlobal("localStorage", { setItem: vi.fn() });
  render(<ThemeToggle langCode="en-IN" />);

  const light = screen.getByRole("button", { name: "Light" });
  expect(light.hasAttribute("aria-pressed")).toBe(false);
  fireEvent.click(light);
  expect(document.documentElement.dataset.theme).toBe("light");

  const dark = screen.getByRole("button", { name: "Dark" });
  expect(dark.hasAttribute("aria-pressed")).toBe(false);
  fireEvent.click(dark);
  expect(document.documentElement.dataset.theme).toBe("dark");
});
