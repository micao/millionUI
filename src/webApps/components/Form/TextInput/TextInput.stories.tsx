import React, { useState } from 'react';
import { ThemeProvider } from '../../ThemeProvider';
import { TextInput } from '.';

function ControlledInput() {
  const [value, setValue] = useState("");

  return (
    <TextInput
      placeholder="Username"
      value={value}
      onChange={(e) => setValue(e.currentTarget.value)}
      variant="bordered"
    />
  );
}

export default {
  title: 'webApps|Inputs/TextInput',
  decorators: [
    (storyFn: any) => (
      <ThemeProvider>
        <div className="p-8 min-h-screen bg-background text-foreground flex items-center justify-center">
          {storyFn()}
        </div>
      </ThemeProvider>
    ),
  ],
};

export const _TextInput = () => (
  <div className="flex flex-row gap-12 w-full max-w-4xl">
    <div className="flex flex-col flex-1 gap-6">
      <h3 className="text-xl font-bold">Default</h3>
      <TextInput placeholder="Username" label="With label" errorMessage="Error message" isInvalid />
      <TextInput placeholder="Without label" />
    </div>
    <div className="flex flex-col flex-1 gap-6">
      <h3 className="text-xl font-bold">Secondary</h3>
      <TextInput placeholder="Username" label="With label" errorMessage="Error message" isInvalid variant="bordered" />
      <TextInput placeholder="Without label" variant="bordered" />
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Controlled component</label>
        <ControlledInput />
      </div>
    </div>
  </div>
);
