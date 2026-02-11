import * as Collapsible from "@radix-ui/react-collapsible";
import { Minimize2 } from "lucide-react";

import { Button } from "../ui/button";
import { Title } from "./title";

export function Header() {
  return (
    <div className="w-full p-3 bg-white/20 border-zinc-700 border-b flex items-center justify-between">
      <Title />

      <Collapsible.Trigger asChild>
        <Button size="icon" type="button">
          <Minimize2 strokeWidth={1.5} className="size-4" />
        </Button>
      </Collapsible.Trigger>
    </div>
  );
}
