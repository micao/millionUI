import React from 'react';
import { ThemeProvider } from '../ThemeProvider';
import { Text } from './index';

export default {
  title: 'webApps|Text/Text',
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

export const _Text = () => (
  <div className="flex flex-row gap-8 w-full max-w-5xl mx-auto">
    <div className="flex-1 p-4">
      <h2 className="text-2xl font-bold mb-4">Small</h2>
      <Text size="sm">
        Lorem ipsum dolor amet edison bulb chicharrones pitchfork 90's butcher freegan. Hell of
        flannel DIY gentrify snackwave man braid. Mumblecore iPhone drinking vinegar taiyaki.
        Intelligentsia air plant narwhal before they sold out gentrify activated charcoal disrupt,
        food truck locavore schlitz raw denim lo-fi meditation cold-pressed VHS.
      </Text>
    </div>
    <div className="flex-1 p-4">
      <h2 className="text-2xl font-bold mb-4">Medium</h2>
      <Text size="md">
        Lorem ipsum dolor amet edison bulb chicharrones pitchfork 90's butcher freegan. Hell of
        flannel DIY gentrify snackwave man braid. Mumblecore iPhone drinking vinegar taiyaki.
        Intelligentsia air plant narwhal before they sold out gentrify activated charcoal disrupt,
        food truck locavore schlitz raw denim lo-fi meditation cold-pressed VHS.
      </Text>
    </div>
    <div className="flex-1 p-4">
      <h2 className="text-2xl font-bold mb-4">Large</h2>
      <Text size="lg">
        Lorem ipsum dolor amet edison bulb chicharrones pitchfork 90's butcher freegan. Hell of
        flannel DIY gentrify snackwave man braid. Mumblecore iPhone drinking vinegar taiyaki.
        Intelligentsia air plant narwhal before they sold out gentrify activated charcoal disrupt,
        food truck locavore schlitz raw denim lo-fi meditation cold-pressed VHS.
      </Text>
    </div>
  </div>
);
