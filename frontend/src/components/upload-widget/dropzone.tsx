import { motion } from "motion/react";
import { useDropzone } from "react-dropzone";

import { usePendingUploadsStatus, useUploads } from "../../store/uploads";
import { CircularProgressBar } from "../ui/circular-progress-bar";

export function Dropzone() {
  const addUploads = useUploads((store) => store.addUploads);
  const uploadsSize = useUploads((store) => store.uploads.size);
  const { globalProgress, hasPendingUploads } = usePendingUploadsStatus();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png"],
    },
    onDrop(acceptedFiles) {
      addUploads(acceptedFiles);
    },
  });

  return (
    <motion.div
      className="px-3 flex flex-col gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div
        data-active={isDragActive}
        className="cursor-pointer text-zinc-400 bg-black/20 p-5 rounded-lg border border-zinc-700 border-dashed h-32 flex flex-col items-center justify-center gap-1 hover:border-zinc-600 transition-colors data-[active=true]:bg-indigo-500/10 data-[active=true]:border-indigo-500"
        {...getRootProps()}
      >
        <input type="file" {...getInputProps()} />

        {hasPendingUploads ? (
          <div className="flex flex-col gap-2.5 items-center">
            <CircularProgressBar
              progress={globalProgress}
              size={56}
              strokeWidth={4}
            />

            <span className="text-xs">Uploading {uploadsSize} files...</span>
          </div>
        ) : (
          <>
            <span className="text-xs">Drop your files here or</span>{" "}
            <span className="text-xs underline">click to open picker</span>
          </>
        )}
      </div>

      <span className="text-xs text-zinc-500">
        Only PNG and JPG files are supported
      </span>
    </motion.div>
  );
}
