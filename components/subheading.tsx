import { cn } from "@/lib/utils";
import React from "react";

export const Subheading = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h2
      className={cn(
        "text-foreground/40 text-lg tracking-wide font-bold uppercase",
        className,
      )}
    >
      {children}
    </h2>
  );
};
