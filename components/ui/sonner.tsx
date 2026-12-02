"use client";

import { Toaster as Sonner } from "sonner";

/** shadcn/ui Toast (sonner variant – shadcn's current recommended toast). */
export function Toaster() {
  return (
    <Sonner
      position="top-center"
      richColors
      closeButton
      toastOptions={{ classNames: { toast: "text-base" } }}
    />
  );
}

export { toast } from "sonner";
