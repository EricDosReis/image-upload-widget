import type { CanceledError } from "axios";
import { create } from "zustand";

import { uploadFile } from "../http/upload-file";

export type Upload = {
  name: string;
  file: File;
  status: "pending" | "success" | "canceled" | "error";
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
        { file: upload.file },
        { signal: upload.abortController.signal },
      );
    } catch (error) {
      set((state) => {
        console.error("Error uploading file", JSON.stringify(error));

        if ((error as CanceledError<Error>).name === "CanceledError") {
          return state;
        }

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
