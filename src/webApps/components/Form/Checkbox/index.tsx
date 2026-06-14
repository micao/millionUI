import React from "react";
import { Checkbox as HeroCheckbox, CheckboxProps as HeroCheckboxProps } from "@heroui/react";

export interface CheckBoxProps extends Omit<HeroCheckboxProps, "children"> {
  label?: React.ReactNode;
  children?: React.ReactNode;
}

export function CheckBox({ label, children, ...props }: CheckBoxProps) {
  return (
    <HeroCheckbox.Root {...props}>
      <HeroCheckbox.Control>
        <HeroCheckbox.Indicator />
      </HeroCheckbox.Control>
      {(label || children) && (
        <HeroCheckbox.Content>
          {label || children}
        </HeroCheckbox.Content>
      )}
    </HeroCheckbox.Root>
  );
}
