import { Dropzone } from "./dropzone";
import { Header } from "./header";
import { List } from "./list";

export function UploadWidget() {
  return (
    <div className="bg-zinc-800 w-full overflow-hidden max-w-90 rounded-xl shadow-md">
      <Header />

      <div className="flex flex-col gap-4 py-3">
        <Dropzone />

        <div
          className="h-px bg-zinc-700 border-t border-black/50 box-content"
          aria-hidden
        />

        <List />
      </div>
    </div>
  );
}
