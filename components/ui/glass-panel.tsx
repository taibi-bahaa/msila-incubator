import type { ComponentPropsWithoutRef } from "react";

type GlassPanelProps = ComponentPropsWithoutRef<"div">;

export function GlassPanel({ className = "", ...props }: GlassPanelProps) {
  return (
    <div
      className={`glass-panel rounded-lg ${className}`}
      {...props}
    />
  );
}
