import { CanceledError } from "axios";
import { create } from "zustand";

import { useShallow } from "zustand/shallow";
import { uploadFile } from "../http/upload-file";
import { compressImage } from "../utils/compress-image";

export type Upload = {
  name: string;
  file: File;
  status: "pending" | "success" | "canceled" | "error";
  originalSizeInBytes: number;
  compressedSizeInBytes?: number;
  uploadedSizeInBytes: number;
  remoteUrl?: string;
  abortController: AbortController;
};

type UploadsState = {
  uploads: Map<string, Upload>;
  addUploads: (files: File[]) => void;
  retryUpload: (uploadId: string) => void;
  cancelUpload: (uploadId: string) => void;
};

export const useUploads = create<UploadsState>((set, get) => {
  async function processUpload(uploadId: string) {
    const upload = get().uploads.get(uploadId);

    if (!upload) {
      return;
    }

    try {
      const compressedImage = await compressImage({
        file: upload.file,
        maxWidth: 1000,
        maxHeight: 1000,
        quality: 0.8,
      });

      set((state) => {
        const newUploads = new Map(state.uploads);
        const upload = newUploads.get(uploadId);

        if (upload) {
          upload.compressedSizeInBytes = compressedImage.size;
          newUploads.set(uploadId, upload);
        }

        return { uploads: newUploads };
      });

      const { url } = await uploadFile(
        {
          file: compressedImage,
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

      set((state) => {
        const newUploads = new Map(state.uploads);
        const upload = newUploads.get(uploadId);

        if (upload) {
          upload.status = "success";
          upload.remoteUrl = url;

          newUploads.set(uploadId, upload);
        }

        return { uploads: newUploads };
      });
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

  function retryUpload(uploadId: string) {
    set((state) => {
      const newUploads = new Map(state.uploads);
      const upload = newUploads.get(uploadId);

      if (upload) {
        upload.status = "pending";
        upload.uploadedSizeInBytes = 0;
        upload.abortController = new AbortController();

        newUploads.set(uploadId, upload);
      }

      return { uploads: newUploads };
    });

    processUpload(uploadId);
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
    retryUpload,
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
            if (item.compressedSizeInBytes) {
              acc.total += item.compressedSizeInBytes;
              acc.uploaded += item.uploadedSizeInBytes;
            }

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
