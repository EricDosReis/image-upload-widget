import * as Collapsible from "@radix-ui/react-collapsible";

import { Dropzone } from "./dropzone";
import { Header } from "./header";
import { List } from "./list";

export function UploadWidget() {
  return (
    <Collapsible.Root className="w-full max-w-90">
      <div className="bg-zinc-800 overflow-hidden rounded-xl shadow-md">
        <Header />

        <Collapsible.Content>
          <div className="flex flex-col gap-4 py-3">
            <Dropzone />

            <div
              className="h-px bg-zinc-700 border-t border-black/50 box-content"
              aria-hidden
            />

            <List />
          </div>
        </Collapsible.Content>
      </div>
    </Collapsible.Root>
  );
}
