import { useState } from "react";
import { Fallacy } from "../../types";
import { Badge } from "../ui/Badge";

export function FallacyTag({ fallacy }: { fallacy: Fallacy }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} className="focus-ring rounded-full">
        <Badge tone="danger" className="cursor-pointer hover:bg-danger/20">
          {fallacy.type}
        </Badge>
      </button>
      {open && (
        <div className="absolute z-10 mt-1.5 w-64 rounded-lg border border-border bg-elevated p-3 text-xs leading-relaxed text-muted shadow-xl animate-fade-in">
          {fallacy.explanation}
        </div>
      )}
    </div>
  );
}
