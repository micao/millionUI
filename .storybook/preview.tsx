import type { Preview } from '@storybook/react';
import '../src/webApps/index.css';

import React from 'react';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="text-foreground bg-background p-4 min-h-[200px]">
        <Story />
      </div>
    ),
  ],
};

export default preview;
