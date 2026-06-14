import React, { useState } from "react";
import { ThemeProvider } from "../ThemeProvider";
import { RangeInput } from ".";
import { Heading } from "../Heading";
import { Icon } from "../Icon";
import { Text } from "../Text";

export const RangeInputDemo = () => {
  const [range, setRange] = useState<number | number[]>(0);
  const prices = ["0$", "19$", "39$", "99$"];
  const team = ["1 licence", "5 licences", "10 licences", "unlimited"];
  
  const currentIndex = Array.isArray(range) ? range[0] : range;

  return (
    <div className="flex flex-col bg-foreground text-background p-6 rounded-lg">
      <div className="flex flex-col items-center">
        <Heading level={1} className="!mb-2">
          {prices[currentIndex]}
        </Heading>
        <Text className="!mb-6 text-background/80">
          {team[currentIndex]}
        </Text>
      </div>
      <div className="flex flex-row gap-4 items-center w-full min-w-[300px]">
        <Icon a11yTitle="user" icon="user" className="text-background" />
        <RangeInput
          minValue={0}
          maxValue={3}
          step={1}
          value={range}
          onChange={setRange}
          aria-label="License range"
          className="flex-1"
        />
        <Icon a11yTitle="users" icon="users" className="text-background" />
      </div>
    </div>
  );
};

export default {
  title: "webApps/Inputs/Range",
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

export const _Range = () => <RangeInputDemo />;
