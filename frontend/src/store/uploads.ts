import { create } from "zustand";
import { uploadFile } from "../http/upload-file";

export type Upload = {
  name: string;
  file: File;
};

type UploadsState = {
  uploads: Map<string, Upload>;
  addUploads: (files: File[]) => void;
};

export const useUploads = create<UploadsState>((set, get) => {
  async function processUpload(uploadId: string) {
    const upload = get().uploads.get(uploadId);

    if (!upload) {
      return;
    }

    await uploadFile({ file: upload.file });
  }

  function addUploads(files: File[]) {
    files.forEach((file) => {
      const id = crypto.randomUUID();

      const upload: Upload = {
        name: file.name,
        file,
      };

      set((state) => {
        return {
          uploads: new Map(state.uploads).set(id, upload),
        };
      });

      processUpload(id);
    });
  }

  return {
    uploads: new Map(),
    addUploads,
  };
});
