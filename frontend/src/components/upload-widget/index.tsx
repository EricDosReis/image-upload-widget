import * as Collapsible from "@radix-ui/react-collapsible";
import { motion, useCycle } from "motion/react";

import { usePendingUploadsStatus } from "../../store/uploads";
import { Dropzone } from "./dropzone";
import { Header } from "./header";
import { List } from "./list";

export function UploadWidget() {
  const [isOpen, toggleOpen] = useCycle(false, true);
  const { hasPendingUploads } = usePendingUploadsStatus();

  return (
    <Collapsible.Root
      className="w-full max-w-90"
      onOpenChange={() => toggleOpen()}
      asChild
    >
      <motion.div
        data-progress={hasPendingUploads}
        className="bg-zinc-800 overflow-hidden w-full rounded-lg data-[state=open]:shadow-shape border border-transparent animate-border data-[state=closed]:rounded-3xl data-[state=closed]:data-[progress=false]:shadow-shape  data-[state=closed]:data-[progress=true]:[background:linear-gradient(45deg,#09090B,--theme(--color-zinc-900)_50%,#09090B)_padding-box,conic-gradient(from_var(--border-angle),--theme(--color-zinc-700/.48)_80%,--theme(--color-indigo-500)_86%,--theme(--color-indigo-300)_90%,--theme(--color-indigo-500)_94%,--theme(--color-zinc-600/.48))_border-box]"
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: {
            width: 360,
            height: "auto",
            transition: {
              duration: 0.2,
            },
          },
          closed: {
            width: "max-content",
            height: 44,
            transition: {
              type: "inertia",
            },
          },
        }}
      >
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
      </motion.div>
    </Collapsible.Root>
  );
}
