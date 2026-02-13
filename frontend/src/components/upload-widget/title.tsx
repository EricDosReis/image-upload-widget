import { UploadCloud } from "lucide-react";

import { usePendingUploadsStatus } from "../../store/uploads";

export function Title() {
  const { globalProgress, hasPendingUploads } = usePendingUploadsStatus();

  return (
    <div className="flex items-center gap-1.5 text-sm font-medium">
      <UploadCloud className="size-5 text-zinc-300" strokeWidth={2} />

      {hasPendingUploads ? (
        <span className="flex items-baseline gap-1">
          Uploading
          <span className="text-xs text-zinc-400 tabular-nums">
            {globalProgress}%
          </span>
        </span>
      ) : (
        <span>Upload Files</span>
      )}
    </div>
  );
}
