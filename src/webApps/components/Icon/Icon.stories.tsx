import React from 'react';
import { ThemeProvider } from '../ThemeProvider';
import { Icon } from '../Icon';
import { Text } from '../Text';

export default {
  title: 'webApps|Images/Icon',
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

export const _Icon = () => (
  <div className="flex flex-col gap-6 items-center bg-background w-full">
    <div className="p-4">
      <Text size="sm">
        Use every icon from FontAwesome library
      </Text>
    </div>
    <div className="flex flex-row gap-4 p-2">
      <Icon a11yTitle="iconDemoTitle" icon="times" color="default" size="sm" />
      <Icon a11yTitle="iconDemoTitle" icon="check" color="default" size="sm" />
      <Icon a11yTitle="iconDemoTitle" icon="bell" color="default" size="sm" />
      <Icon a11yTitle="iconDemoTitle" icon="bookmark" color="default" size="sm" />
      <Icon a11yTitle="iconDemoTitle" icon="calendar" color="default" size="sm" />
      <Icon a11yTitle="iconDemoTitle" icon="file" color="default" size="sm" />
    </div>
    <div className="flex flex-row gap-4 p-2">
      <Icon a11yTitle="iconDemoTitle" icon="fill" color="default" size="lg" />
      <Icon a11yTitle="iconDemoTitle" icon="star" color="default" size="lg" />
      <Icon a11yTitle="iconDemoTitle" icon="folder" color="default" size="lg" />
      <Icon a11yTitle="iconDemoTitle" icon="frog" color="default" size="lg" />
      <Icon a11yTitle="iconDemoTitle" icon="user" color="default" size="lg" />
      <Icon a11yTitle="iconDemoTitle" icon="grin" color="default" size="lg" />
    </div>
    <div className="flex flex-row gap-4 p-2">
      <Icon a11yTitle="iconDemoTitle" icon="heart" color="default" size="xl" />
      <Icon a11yTitle="iconDemoTitle" icon="info-circle" color="default" size="xl" />
      <Icon a11yTitle="iconDemoTitle" icon="pen" color="default" size="xl" />
      <Icon a11yTitle="iconDemoTitle" icon="play" color="default" size="xl" />
      <Icon a11yTitle="iconDemoTitle" icon="search-plus" color="default" size="xl" />
      <Icon a11yTitle="iconDemoTitle" icon="sign-in-alt" color="default" size="xl" />
    </div>
  </div>
);
