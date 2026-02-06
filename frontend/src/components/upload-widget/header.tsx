import { Minimize2 } from "lucide-react";

export function Header() {
  return (
    <div className="w-full p-4 py-2 bg-white/20 border-zinc-700 border-b flex items-center justify-between">
      <span className="text-sm font-medium">Upload Files</span>

      <button type="button">
        <Minimize2 strokeWidth={1.5} className="size-4" />
      </button>
    </div>
  );
}
