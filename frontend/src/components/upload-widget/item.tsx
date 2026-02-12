import * as Progress from "@radix-ui/react-progress";
import { Download, Link2, RefreshCcw, X } from "lucide-react";

import { useUploads, type Upload } from "../../store/uploads";
import { formatBytes } from "../../utils/format-bytes";
import { Button } from "../ui/button";

type ItemProps = {
  upload: Upload;
  uploadId: string;
};

export function Item({ upload, uploadId }: ItemProps) {
  const cancelUpload = useUploads((state) => state.cancelUpload);

  return (
    <div className="p-3 rounded-lg flex flex-col gap-3 shadow-shape-content bg-white/2 relative overflow-hidden">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium max-w-[60%] flex items-center gap-1">
          <span className="truncate">{upload.name}</span>
        </span>

        <span className="text-xs text-zinc-400 flex gap-1.5 items-center">
          <span className="line-through">{formatBytes(upload.file.size)}</span>

          <div aria-hidden={true} className="size-1 rounded-full bg-zinc-700" />

          <span>
            300KB <span className="text-green-400 ml-1">-94%</span>
          </span>

          <div aria-hidden={true} className="size-1 rounded-full bg-zinc-700" />

          <span>45%</span>
        </span>
      </div>

      <Progress.Root className="bg-zinc-800 rounded-full h-1 overflow-hidden">
        <Progress.Indicator
          className="bg-indigo-500 h-1"
          style={{ width: "43%" }}
        />
      </Progress.Root>

      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
        <Button size="small">
          <Download className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Download compressed image</span>
        </Button>

        <Button size="small">
          <Link2 className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Copy remote URL</span>
        </Button>

        <Button size="small">
          <RefreshCcw className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Retry upload</span>
        </Button>

        <Button size="small" onClick={() => cancelUpload(uploadId)}>
          <X className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Cancel upload</span>
        </Button>
      </div>
    </div>
  );
}
