import { UploadCloud } from "lucide-react";

export function Title() {
  return (
    <div className="flex items-center gap-1.5 text-sm font-medium">
      <UploadCloud className="size-5 text-zinc-300" strokeWidth={2} />

      <span>Upload Files</span>
    </div>
  );
}
