import { UploadCloud } from "lucide-react";

export function Title() {
  const hasPendingUploads = true;
  const uploadTotalPercentage = 45;

  return (
    <div className="flex items-center gap-1.5 text-sm font-medium">
      <UploadCloud className="size-5 text-zinc-300" strokeWidth={2} />

      {hasPendingUploads ? (
        <span className="flex items-baseline gap-1">
          Uploading
          <span className="text-xs text-zinc-400 tabular-nums">
            {uploadTotalPercentage}%
          </span>
        </span>
      ) : (
        <span>Upload Files</span>
      )}
    </div>
  );
}
