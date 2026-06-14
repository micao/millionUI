import React, { useState } from "react";
import { ThemeProvider } from "../../ThemeProvider";
import { CheckBox } from ".";

export const CheckBoxDemo = (props: any) => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <CheckBox
      isSelected={isChecked}
      onChange={setIsChecked}
      {...props}
    />
  );
};

export default {
  title: "webApps/Inputs/Checkbox",
  decorators: [
    (Story: any) => (
      <ThemeProvider>
        <div className="p-8 min-h-screen bg-background text-foreground flex items-center justify-center">
          <Story />
        </div>
      </ThemeProvider>
    )
  ]
};

export const Default = () => (
  <div className="flex flex-col gap-4">
    <CheckBoxDemo label="I Agree" />
    <CheckBoxDemo label="Remember Me" defaultSelected />
    <CheckBoxDemo label="Disabled" isDisabled />
  </div>
);
