import { ExifData } from "libexif-wasm";
import { describe, expect, test as baseTest } from "vitest";
import { render } from "vitest-browser-react";

import { m } from "#paraglide/messages";
import { getFixture } from "@exifi/test-fixtures";

import { IfdAccordion } from "./IfdAccordion";

const test = baseTest.extend("plainJpgWithExif", () =>
  getFixture("plain-jpg-with-exif"),
);

describe("IfdAccordion", () => {
  test("correctly displays IFDs of Exif metadata", async ({
    plainJpgWithExif,
  }) => {
    using exifData = ExifData.newFromData(plainJpgWithExif.image);

    const screen = await render(<IfdAccordion exifData={exifData} />);

    expect(
      screen.getByTerm(m.exif_tag_title_x_resolution()),
    ).toMatchTextContent("72");
    expect(
      screen.getByTerm(m.exif_tag_title_y_resolution()),
    ).toMatchTextContent("72");
    expect(
      screen.getByTerm(m.exif_tag_title_resolution_unit()),
    ).toMatchTextContent("Inch");
    expect(
      screen.getByTerm(m.exif_tag_title_exif_version()),
    ).toMatchTextContent("Exif Version 2.1");
    expect(
      screen.getByTerm(m.exif_tag_title_flash_pix_version()),
    ).toMatchTextContent("FlashPix Version 1.0");
    expect(screen.getByTerm(m.exif_tag_title_color_space())).toMatchTextContent(
      "Uncalibrated",
    );
  });
});
