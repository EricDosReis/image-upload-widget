import { create } from "zustand";

export type Upload = {
  name: string;
  file: File;
};

type UploadsState = {
  uploads: Map<string, Upload>;
  addUploads: (files: File[]) => void;
};

export const useUploads = create<UploadsState>((set, get) => {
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
    });
  }

  return {
    uploads: new Map(),
    addUploads,
  };
});
