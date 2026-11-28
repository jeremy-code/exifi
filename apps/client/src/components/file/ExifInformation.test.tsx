import { ExifData } from "libexif-wasm";
import { describe, expect, test as baseTest } from "vitest";
import { render } from "vitest-browser-react";

import { m } from "#paraglide/messages";
import { getFixture } from "@exifi/test-fixtures";

import { ExifInformation } from "./ExifInformation";

const test = baseTest.extend("plainJpgWithExif", () =>
  getFixture("plain-jpg-with-exif"),
);

describe("ExifInformation", () => {
  test("renders information with Exif data", async ({ plainJpgWithExif }) => {
    using exifData = ExifData.newFromData(plainJpgWithExif.image);

    const screen = await render(<ExifInformation exifData={exifData} />);

    expect(screen.getByText(m.files_exif_info_title())).toBeInTheDocument();
    expect(screen.getByTerm(m.files_exif_info_byte_order())).toHaveTextContent(
      m.files_exif_byte_order({ byteOrder: "MOTOROLA" }),
    );
    expect(screen.getByTerm(m.files_exif_info_data_type())).toHaveTextContent(
      m.files_exif_data_type({ dataType: "UNKNOWN" }),
    );
    expect(screen.getByTerm(m.files_exif_info_makernote())).toHaveTextContent(
      m.files_does_not_exist(),
    );
    expect(
      screen.getByTerm(m.files_exif_info_number_of_entries()),
    ).toHaveTextContent("6");
  });

  test("renders information with no Exif data", async () => {
    using exifData = ExifData.new();

    const screen = await render(<ExifInformation exifData={exifData} />);

    expect(screen.getByText(m.files_exif_info_title())).toBeInTheDocument();

    expect(screen.getByTerm(m.files_exif_info_byte_order())).toHaveTextContent(
      m.files_exif_byte_order({ byteOrder: "MOTOROLA" }),
    );
    expect(screen.getByTerm(m.files_exif_info_data_type())).toHaveTextContent(
      m.files_exif_data_type({ dataType: "UNKNOWN" }),
    );
    expect(screen.getByTerm(m.files_exif_info_makernote())).toHaveTextContent(
      m.files_does_not_exist(),
    );
    expect(
      screen.getByTerm(m.files_exif_info_number_of_entries()),
    ).toHaveTextContent("0");
  });
});
