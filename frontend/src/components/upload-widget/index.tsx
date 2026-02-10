import * as Collapsible from "@radix-ui/react-collapsible";
import { motion, useCycle } from "motion/react";

import { Dropzone } from "./dropzone";
import { Header } from "./header";
import { List } from "./list";

export function UploadWidget() {
  const [isOpen, toggleOpen] = useCycle(false, true);

  return (
    <Collapsible.Root
      className="w-full max-w-90"
      onOpenChange={() => toggleOpen()}
    >
      <motion.div
        className="bg-zinc-800 overflow-hidden w-90 rounded-xl shadow-shape"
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
