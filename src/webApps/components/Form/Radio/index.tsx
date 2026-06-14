import React from "react";
import { RadioGroup as HeroRadioGroup, Radio as HeroRadio, RadioProps as HeroRadioProps } from "@heroui/react";

export interface RadioProps extends Omit<HeroRadioProps, "children"> {
  label?: React.ReactNode;
  children?: React.ReactNode;
}

export const RadioButtonGroup = HeroRadioGroup;

export function Radio({ label, children, ...props }: RadioProps) {
  return (
    <HeroRadio.Root {...props}>
      <HeroRadio.Control>
        <HeroRadio.Indicator />
      </HeroRadio.Control>
      {(label || children) && (
        <HeroRadio.Content>
          {label || children}
        </HeroRadio.Content>
      )}
    </HeroRadio.Root>
  );
}
