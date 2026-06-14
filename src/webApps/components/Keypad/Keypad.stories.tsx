import React, { useState } from "react";
import { ThemeProvider } from "../ThemeProvider";
import { KeyPad, FLOAT_KEYPAD } from ".";
import { Heading } from "../Heading";

export const SmallKeyPadDemo = () => {
  const [value, setValue] = useState("");
  return (
    <div className="flex flex-col items-center w-[250px] gap-4">
      <Heading level={4}>{value || "VALUE"}</Heading>
      <KeyPad keys={FLOAT_KEYPAD} size="md" onChange={setValue} />
    </div>
  );
};

export default {
  title: "webApps/Inputs/Keypad",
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

export const _Keypad = () => <SmallKeyPadDemo />;
