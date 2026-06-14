import React from 'react';
import { ThemeProvider } from '../ThemeProvider';
import { Heading } from './index';

export default {
  title: 'webApps|Text/Heading',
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

export const _Heading = () => (
  <div className="flex flex-col gap-4 w-full max-w-lg">
    <Heading level={1}>Heading Level 1</Heading>
    <Heading level={2}>Heading Level 2</Heading>
    <Heading level={3}>Heading Level 3</Heading>
    <Heading level={4}>Heading Level 4</Heading>
    <Heading level={5}>Heading Level 5</Heading>
    <Heading level={6}>Heading Level 6</Heading>
  </div>
);
