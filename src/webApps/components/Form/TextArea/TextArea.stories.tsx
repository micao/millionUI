import React from 'react';
import { ThemeProvider } from '../../ThemeProvider';
import { TextArea } from '.';

export default {
  title: 'webApps|Inputs/TextArea',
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

export const _TextArea = () => (
  <div className="flex flex-row gap-8 w-full max-w-2xl">
    <div className="flex flex-col gap-4 w-full">
      <TextArea
        label="Text Area"
        placeholder="Username"
        minRows={9}
        isInvalid
        errorMessage="Error message"
      />
    </div>
  </div>
);
