import React, { useState } from 'react';
import { ThemeProvider } from '../../ThemeProvider';
import { RadioButtonGroup, Radio } from '.';

export const RadioButtonDemo = () => {
  const [selection, setSelection] = useState('');
  return (
    <RadioButtonGroup
      label="Select your account type"
      value={selection}
      onChange={setSelection}
    >
      <Radio value="pro">Pro account</Radio>
      <Radio value="corp">Enterprise account</Radio>
    </RadioButtonGroup>
  );
};

export default {
  title: 'webApps|Inputs/Radio',
  decorators: [
    (storyFn: any) => (
      <ThemeProvider>
        <div className="p-8 min-h-screen bg-background text-foreground flex items-center justify-center">
          {storyFn()}
        </div>
      </ThemeProvider>
    ),
  ],
  excludeStories: ['RadioButtonDemo'],
};

export const _Radio = () => (
  <div className="flex items-center justify-center w-full">
    <RadioButtonDemo />
  </div>
);
