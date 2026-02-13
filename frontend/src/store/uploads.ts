import { CanceledError } from "axios";
import { create } from "zustand";

import { useShallow } from "zustand/shallow";
import { uploadFile } from "../http/upload-file";

export type Upload = {
  name: string;
  file: File;
  status: "pending" | "success" | "canceled" | "error";
  originalSizeInBytes: number;
  uploadedSizeInBytes: number;
  abortController: AbortController;
};

type UploadsState = {
  uploads: Map<string, Upload>;
  addUploads: (files: File[]) => void;
  cancelUpload: (uploadId: string) => void;
};

export const useUploads = create<UploadsState>((set, get) => {
  async function processUpload(uploadId: string) {
    const upload = get().uploads.get(uploadId);

    if (!upload) {
      return;
    }

    try {
      await uploadFile(
        {
          file: upload.file,
          onProgress: (uploadedSizeInBytes) => {
            set((state) => {
              const newUploads = new Map(state.uploads);
              const upload = newUploads.get(uploadId);

              if (upload) {
                upload.uploadedSizeInBytes = uploadedSizeInBytes;
                newUploads.set(uploadId, upload);
              }

              return { uploads: newUploads };
            });
          },
        },
        { signal: upload.abortController.signal },
      );
    } catch (error) {
      console.error("Error uploading file", error);

      if (error instanceof CanceledError) {
        return;
      }

      set((state) => {
        const newUploads = new Map(state.uploads);
        const upload = newUploads.get(uploadId);

        if (upload) {
          upload.status = "error";
          newUploads.set(uploadId, upload);
        }

        return { uploads: newUploads };
      });
    }
  }

  function addUploads(files: File[]) {
    files.forEach((file) => {
      const id = crypto.randomUUID();
      const abortController = new AbortController();

      const upload: Upload = {
        name: file.name,
        file,
        status: "pending",
        originalSizeInBytes: file.size,
        uploadedSizeInBytes: 0,
        abortController,
      };

      set((state) => {
        return {
          uploads: new Map(state.uploads).set(id, upload),
        };
      });

      processUpload(id);
    });
  }

  function cancelUpload(uploadId: string) {
    set((state) => {
      const newUploads = new Map(state.uploads);
      const upload = newUploads.get(uploadId);

      if (upload) {
        upload.status = "canceled";
        newUploads.set(uploadId, upload);
      }

      upload?.abortController.abort();

      return {
        uploads: newUploads,
      };
    });
  }

  return {
    uploads: new Map(),
    addUploads,
    cancelUpload,
  };
});

export const usePendingUploadsStatus = () => {
  return useUploads(
    useShallow((state) => {
      const hasPendingUploads = Array.from(state.uploads.values()).some(
        (upload) => upload.status === "pending",
      );

      if (!hasPendingUploads) {
        return { hasPendingUploads, globalProgress: 100 };
      }

      const { total, uploaded } = Array.from(state.uploads.values())
        .filter((upload) => upload.status !== "canceled")
        .reduce(
          (acc, item) => {
            acc.total += item.originalSizeInBytes;
            acc.uploaded += item.uploadedSizeInBytes;

            return acc;
          },
          { total: 0, uploaded: 0 },
        );

      const globalProgress = Math.min(
        Math.round((uploaded * 100) / total),
        100,
      );

      return {
        hasPendingUploads,
        globalProgress,
      };
    }),
  );
};
