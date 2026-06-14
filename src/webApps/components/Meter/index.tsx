import React from "react";
import { ProgressBar, ProgressCircle } from "@heroui/react";

export interface MeterProps {
  type?: "circle" | "bar";
  [key: string]: any;
}

export function Meter({ type = "bar", ...props }: MeterProps) {
  if (type === "circle") {
    return (
      <ProgressCircle.Root {...props}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle.Root>
    );
  }
  return (
    <ProgressBar.Root {...props}>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar.Root>
  );
}
