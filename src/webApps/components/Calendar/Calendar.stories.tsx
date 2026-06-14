import React, { useState } from "react";
import { ThemeProvider } from "../ThemeProvider";
import { Calendar } from ".";

export const CalendarDemo = () => {
  return (
    <Calendar aria-label="Date (Uncontrolled)" />
  );
};

export default {
  title: "webApps/Calendar",
  decorators: [
    (Story: any) => (
      <ThemeProvider>
        <div className="p-8 min-h-screen bg-background text-foreground flex items-center justify-center">
          <Story />
        </div>
      </ThemeProvider>
    )
  ]
};

export const Basic = () => (
    <div className="flex items-center justify-center w-full">
      <CalendarDemo />
    </div>
  );
