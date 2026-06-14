import React from "react";
import { Button } from ".";
import { ThemeProvider } from "../ThemeProvider";

export default {
  title: "webApps/Inputs/Button",
  decorators: [
    (Story: any) => (
      <ThemeProvider>
        <div className="p-8 min-h-screen bg-background text-foreground">
          <Story />
        </div>
      </ThemeProvider>
    )
  ]
};

export const Basic = () => (
    <div className="flex flex-col gap-4 items-center justify-center w-full">
      <Button color="primary">Primary</Button>
      <Button color="primary" className="w-full">Primary Full Width</Button>
      <Button variant="bordered">Secondary</Button>
      <Button as="a" href="#" variant="bordered">Secondary Anchor</Button>
      <Button variant="bordered" className="w-full">Secondary Full Width</Button>
    </div>
  );

export const WithIcon = () => (
    <div className="flex flex-col gap-4 items-center justify-center w-full">
      <Button color="danger" variant="flat">Error Button</Button>
      <Button color="success" variant="solid">Success Button</Button>
    </div>
  );
