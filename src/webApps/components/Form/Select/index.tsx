import React from "react";
import { Select as HeroSelect } from "@heroui/react";
import { ListBox, ListBoxItem as HeroSelectItem } from "@heroui/react";

export interface SelectProps {
  options?: any[];
  [key: string]: any;
}

export function Select({ options, children, ...props }: SelectProps) {
  return (
    <HeroSelect.Root {...props}>
      <HeroSelect.Trigger>
        <HeroSelect.Value />
      </HeroSelect.Trigger>
      <HeroSelect.Popover>
        <ListBox>
          {children || (options && options.map((opt: any, index: number) => {
            const value = opt?.value !== undefined ? opt.value : opt;
            const label = opt?.label !== undefined ? opt.label : opt;
            return (
              <HeroSelectItem key={value || index} id={value}>
                {label}
              </HeroSelectItem>
            );
          }))}
        </ListBox>
      </HeroSelect.Popover>
    </HeroSelect.Root>
  );
}

export { HeroSelectItem as SelectItem };
