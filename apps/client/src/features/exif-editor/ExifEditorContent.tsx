import { startTransition, useEffect, useState } from "react";

import { ExifData } from "libexif-wasm";

import { ExifInformation } from "#components/file/ExifInformation";
import { useExifData } from "#hooks/useExifData";
import { m } from "#paraglide/messages";
import { Skeleton } from "@exifi/ui/components/Skeleton";
import { toastQueue } from "@exifi/ui/components/Toast";

import { ExifTable } from "./components/ExifTable";
import { ExifToolbar } from "./components/ExifToolbar";
import { UnsavedDialog } from "./components/dialogs/UnsavedDialog";
import { ExifEditorProvider } from "./contexts/ExifEditorContext";

const ExifEditorContentInner = ({ exifData }: { exifData: ExifData }) => {
  return (
    <ExifEditorProvider exifData={exifData}>
      <ExifInformation exifData={exifData} />
      <ExifToolbar />
      <ExifTable />
      <UnsavedDialog />
    </ExifEditorProvider>
  );
};

const ExifEditorContent = ({ file }: { file: File }) => {
  const exifDataFromFile = useExifData(file);
  const isExifDataFromFileNull = exifDataFromFile === null;
  const [initialExifData, setInitialExifData] = useState<ExifData | null>(null);
  const exifData = isExifDataFromFileNull ? initialExifData : exifDataFromFile;

  useEffect(() => {
    if (isExifDataFromFileNull) {
      console.log("Initializing Exif data...");
      const currInitialExifData = ExifData.new();
      startTransition(() => {
        toastQueue.add(
          {
            title: m.editor_toast_no_exif_data(),
            toastProps: { variant: "subtle" },
          },
          { timeout: 5_000 /* 5 seconds */ },
        );
        setInitialExifData(currInitialExifData);
      });
      return () => currInitialExifData.free();
    }
    return () => {};
  }, [isExifDataFromFileNull]);

  if (exifData !== null) {
    return <ExifEditorContentInner exifData={exifData} />;
  }

  // Only appears on initial render when no Exif data was found
  return <Skeleton className="h-75 w-full" />;
};

export { ExifEditorContent };
