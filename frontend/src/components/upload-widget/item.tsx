import * as Progress from "@radix-ui/react-progress";
import { Download, Link2, RefreshCcw, X } from "lucide-react";

import { useUploads, type Upload } from "../../store/uploads";
import { downloadUrl } from "../../utils/download-url";
import { formatBytes } from "../../utils/format-bytes";
import { Button } from "../ui/button";

type ItemProps = {
  upload: Upload;
  uploadId: string;
};

export function Item({ upload, uploadId }: ItemProps) {
  const cancelUpload = useUploads((state) => state.cancelUpload);
  const retryUpload = useUploads((state) => state.retryUpload);

  const progress = Math.min(
    upload.compressedSizeInBytes
      ? Math.round(
          (upload.uploadedSizeInBytes * 100) / upload.compressedSizeInBytes,
        )
      : 0,
    100,
  );

  return (
    <div className="p-3 rounded-lg flex flex-col gap-3 shadow-shape-content bg-white/2 relative overflow-hidden">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium max-w-[60%] flex items-center gap-1">
          <span className="truncate">{upload.name}</span>
        </span>

        <span className="text-xs text-zinc-400 flex gap-1.5 items-center">
          <span className="line-through">
            {formatBytes(upload.originalSizeInBytes)}
          </span>

          <div aria-hidden={true} className="size-1 rounded-full bg-zinc-700" />

          <span>
            {upload.compressedSizeInBytes &&
              formatBytes(upload.compressedSizeInBytes)}{" "}
            {upload.compressedSizeInBytes && (
              <span className="text-green-400 ml-1">
                -
                {Math.round(
                  ((upload.originalSizeInBytes - upload.compressedSizeInBytes) *
                    100) /
                    upload.originalSizeInBytes,
                )}
                %
              </span>
            )}
          </span>

          <div aria-hidden={true} className="size-1 rounded-full bg-zinc-700" />

          {upload.status === "pending" && <span>{Math.round(progress)}%</span>}

          {upload.status === "error" && (
            <span className="text-red-400">Error</span>
          )}

          {upload.status === "success" && (
            <span className="text-green-400">Success</span>
          )}

          {upload.status === "canceled" && (
            <span className="text-orange-500">Canceled</span>
          )}
        </span>
      </div>

      <Progress.Root
        value={progress}
        className="bg-zinc-800 group rounded-full h-1 overflow-hidden"
        data-status={upload.status}
      >
        <Progress.Indicator
          className="bg-indigo-500 h-1 group-data-[status='success']:bg-green-400 group-data-[status='error']:bg-red-400 group-data-[status='canceled']:bg-orange-500 transition-all"
          style={{ width: `${progress}%` }}
        />
      </Progress.Root>

      <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
        <Button
          size="small"
          aria-disabled={upload.status !== "success"}
          onClick={() => {
            if (upload.remoteUrl) {
              downloadUrl(upload.remoteUrl);
            }
          }}
        >
          <Download className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Download compressed image</span>
        </Button>

        <Button
          size="small"
          disabled={!upload.remoteUrl}
          onClick={() =>
            upload.remoteUrl && navigator.clipboard.writeText(upload.remoteUrl)
          }
        >
          <Link2 className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Copy remote URL</span>
        </Button>

        <Button
          size="small"
          disabled={!["error", "canceled"].includes(upload.status)}
          onClick={() => retryUpload(uploadId)}
        >
          <RefreshCcw className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Retry upload</span>
        </Button>

        <Button
          disabled={upload.status !== "pending"}
          size="small"
          onClick={() => cancelUpload(uploadId)}
        >
          <X className="size-4" strokeWidth={1.5} />
          <span className="sr-only">Cancel upload</span>
        </Button>
      </div>
    </div>
  );
}
