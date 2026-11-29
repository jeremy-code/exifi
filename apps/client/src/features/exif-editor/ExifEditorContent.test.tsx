import type { ReactNode } from "react";

import type { useBlocker } from "@tanstack/react-router";
import {
  describe,
  expect,
  test as baseTest,
  afterEach,
  vi,
  assert,
} from "vitest";
import { render } from "vitest-browser-react";

import { AppProvider } from "#components/misc/AppProvider";
import { FileProvider } from "#contexts/FileContext";
import { m } from "#paraglide/messages";
import { getLocale } from "#paraglide/runtime";
import { getFixture } from "@exifi/test-fixtures";
import { toastQueue } from "@exifi/ui/components/Toast";

import { ExifEditorContent } from "./ExifEditorContent";

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    useBlocker: vi.fn<typeof useBlocker>().mockImplementation(() => ({
      proceed: undefined,
      reset: undefined,
      current: undefined,
      next: undefined,
      status: "idle",
      action: undefined,
    })),
  };
});

const test = baseTest.extend("plainJpg", () => getFixture("plain-jpg"));

describe("ExifEditorContent", () => {
  afterEach(() => {
    toastQueue.clear();
  });

  test("correctly renders Exif Editor content", async ({ plainJpg }) => {
    const file = new File([plainJpg.image], "plain-jpg.jpg", {
      type: "image/jpeg",
    });
    const addSpy = vi.spyOn(toastQueue, "add");
    const screen = await render(<ExifEditorContent file={file} />, {
      wrapper: ({ children }: { children: ReactNode }) => (
        <AppProvider>
          <FileProvider initialFile={file}>{children}</FileProvider>
        </AppProvider>
      ),
    });
    await expect
      .poll(() => addSpy)
      .toHaveBeenCalledWith(
        expect.objectContaining({ title: m.editor_toast_no_exif_data() }),
        expect.objectContaining({ timeout: 5_000 }),
      );
    await expect
      .poll(() => screen.getByText(m.files_exif_info_title()))
      .toBeInTheDocument();
    const initializeButtonText = Array.from(
      new Intl.Segmenter(getLocale(), { granularity: "sentence" }).segment(
        m.editor_table_empty(),
      ),
      (v) => v.segment,
    )[1];

    assert.isDefined(initializeButtonText);
    console.log(initializeButtonText);
    await expect
      .poll(() => screen.getByText(initializeButtonText))
      .toBeInTheDocument();
  });
});
