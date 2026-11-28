import type { UseThemeProps } from "next-themes";
import { describe, expect, vi, test } from "vitest";
import { render } from "vitest-browser-react";

import { m } from "#paraglide/messages";

import { ThemeToggle } from "./ThemeToggle";

let mockResolvedTheme = "light";
const mockSetTheme = vi.fn<UseThemeProps["setTheme"]>();

vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: mockResolvedTheme,
    setTheme: mockSetTheme,
  }),
}));

describe("ThemeToggle", () => {
  test("renders light theme correctly", async () => {
    mockResolvedTheme = "light";

    const screen = await render(<ThemeToggle data-testid="theme-toggle" />);

    expect(
      screen.getByLabelText(m.layout_theme_switch_to_dark()),
    ).toBeInTheDocument();
    expect(screen.getByTestId("theme-toggle")).not.toHaveAttribute(
      "data-selected",
      "true",
    );
  });

  test("renders dark theme correctly", async () => {
    mockResolvedTheme = "dark";

    const screen = await render(<ThemeToggle data-testid="theme-toggle" />);

    expect(
      screen.getByLabelText(m.layout_theme_switch_to_light()),
    ).toBeInTheDocument();
    expect(screen.getByTestId("theme-toggle")).toHaveAttribute(
      "data-selected",
      "true",
    );
  });

  test("switches to dark theme when clicked in light theme", async () => {
    mockResolvedTheme = "light";
    const screen = await render(<ThemeToggle data-testid="theme-toggle" />);

    await screen.getByTestId("theme-toggle").click();

    expect(mockSetTheme).toHaveBeenCalledExactlyOnceWith("dark");
  });

  test("switches to light theme when clicked in dark theme", async () => {
    mockResolvedTheme = "dark";
    const screen = await render(<ThemeToggle data-testid="theme-toggle" />);

    await screen.getByTestId("theme-toggle").click();

    expect(mockSetTheme).toHaveBeenCalledExactlyOnceWith("light");
  });

  test("renders children", async () => {
    mockResolvedTheme = "light";
    const screen = await render(<ThemeToggle>Theme</ThemeToggle>);

    await expect.element(screen.getByText("Theme")).toBeInTheDocument();
  });
});
