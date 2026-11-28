import { ExifData } from "libexif-wasm";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";

import { ExifEditorProvider } from "#features/exif-editor/contexts/ExifEditorContext";
import { m } from "#paraglide/messages";

import { ExifEntryAddForm } from "./ExifEntryAddForm";

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal()),
  useBlocker: () => ({ status: "idle" }),
}));

describe("ExifEntryAddForm", () => {
  test("adds ASCII entries", async () => {
    const expectedImageDescription = "This is an image description";

    using exifData = ExifData.new();
    const screen = await render(<ExifEntryAddForm />, {
      wrapper: ({ children }) => (
        <ExifEditorProvider exifData={exifData}>{children}</ExifEditorProvider>
      ),
    });

    await userEvent.fill(
      screen
        .getByLabelText(m.editor_add_tag_label())
        // Otherwise, the button is also included in the locator
        .and(screen.getByRole("combobox")),
      "ImageDescription",
    );
    await userEvent.click(
      screen.getByRole("option").filter({ hasText: "ImageDescription" }),
    );
    await userEvent.click(screen.getByLabelText(m.editor_add_ifd_label()));
    await userEvent.click(
      screen.getByRole("option").filter({ hasText: m.exif_ifd_name_ifd_0() }),
    );
    await userEvent.click(screen.getByLabelText(m.editor_add_format_label()));
    await userEvent.click(
      screen.getByRole("option").filter({ hasText: m.exif_format_ascii() }),
    );
    await userEvent.fill(
      screen.getByLabelText(m.editor_field_value()),
      expectedImageDescription,
    );
    await userEvent.click(screen.getByText(m.editor_add_submit()));

    const imageDescriptionEntry = exifData.ifd[0].getEntry("IMAGE_DESCRIPTION");
    expect.assert(imageDescriptionEntry !== null);
    expect(imageDescriptionEntry.toString()).toBe(expectedImageDescription);
  });
});
