import { describe, expect, test as baseTest } from "vitest";
import { render } from "vitest-browser-react";

import { m } from "#paraglide/messages";
import { formatBytes } from "#utils/formatBytes";
import { getFixture } from "@exifi/test-fixtures";

import { FileInformation } from "./FileInformation";

const test = baseTest.extend("plainJpgWithExif", () =>
  getFixture("plain-jpg-with-exif"),
);

describe("FileInformation", () => {
  test("renders file information", async ({ plainJpgWithExif }) => {
    const file = new File([plainJpgWithExif.image], "plain-jpg-with-exif.jpg", {
      type: "image/jpeg",
    });

    const screen = await render(<FileInformation file={file} />);

    expect(screen.getByText(m.files_file_info_title())).toBeInTheDocument();

    expect(
      // Matches both "File" and "File size", so filter to the correct element
      screen.getByTerm(m.files_file_info_file()).filter({ hasText: file.name }),
    ).toMatchTextContent(file.name);
    expect(screen.getByTerm(m.files_file_info_file_size())).toMatchTextContent(
      formatBytes(file.size, undefined, { maximumFractionDigits: 1 }),
    );
    expect(
      screen.getByTerm(m.files_file_info_last_modified()).getByRole("time"),
    ).toHaveAttribute(
      "datetime",
      Temporal.Instant.fromEpochMilliseconds(file.lastModified).toString(),
    );
    await expect
      .element(screen.getByTerm(m.files_file_info_dimensions()))
      .toHaveTextContent(m.files_image_dimensions({ width: 1, height: 1 }));
  });
});
