import React from 'react';
import { ThemeProvider } from '../ThemeProvider';
import { MessageBubble } from '.';
import { Text } from '../Text';

export default {
  title: 'webApps|Message/MessageBubble',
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

export const _MessageBubble = () => (
  <div className="flex flex-row gap-12 w-full max-w-4xl">
    <MessageBubble color="primary" right>
      <Text size="sm">
        Lorem ipsum dolor amet kombucha hexagon pabst pork belly. Shoreditch chillwave
        sartorial, health goth iceland umami hoodie. Cold-pressed kombucha hexagon ugh fanny
        pack. Schlitz try-hard shaman pitchfork copper mug, VHS PBR&B food truck photo booth.
      </Text>
    </MessageBubble>
    
    <MessageBubble color="default">
      <Text size="sm">
        Lorem ipsum dolor amet kombucha hexagon pabst pork belly. Shoreditch chillwave
        sartorial, health goth iceland umami hoodie. Cold-pressed kombucha hexagon ugh fanny
        pack. Schlitz try-hard shaman pitchfork copper mug, VHS PBR&B food truck photo booth.
      </Text>
    </MessageBubble>
  </div>
);
