import React, { useState } from 'react';
import { ThemeProvider } from '../../ThemeProvider';
import { Select, SelectItem } from '../Select';

const SelectDemo = () => {
  const options = [
    { label: 'Option 1', value: 'opt1' },
    { label: 'Option 2', value: 'opt2' },
    { label: 'Option 3', value: 'opt3' }
  ];
  const [selected, setSelected] = useState<any>(new Set([]));
  return (
    <Select
      label="Select an option"
      placeholder="Select..."
      selectedKeys={selected}
      onSelectionChange={setSelected}
      options={options}
      className="max-w-xs"
    />
  );
};

export default {
  title: 'webApps|Inputs/Select',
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

export const _Select = () => (
  <div className="flex items-center justify-center w-full">
    <SelectDemo />
  </div>
);
