"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useEffect } from "react";

export default function PrintCvButton() {
  // Always print in the light theme, also when the print dialog is opened with Ctrl+P.
  useEffect(() => {
    const root = document.documentElement;
    let wasDark = false;
    const before = () => {
      wasDark = root.classList.contains("dark");
      root.classList.remove("dark");
    };
    const after = () => {
      if (wasDark) root.classList.add("dark");
      wasDark = false;
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="gap-2 w-fit cursor-pointer print:hidden"
      onClick={() => window.print()}
    >
      <Printer className="size-3.5" aria-hidden />
      Print CV
    </Button>
  );
}
