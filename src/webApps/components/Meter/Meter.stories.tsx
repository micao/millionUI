import React, { useEffect, useRef, useState } from "react";
import { ThemeProvider } from "../ThemeProvider";
import { Meter } from ".";

export const MeterDemo = () => {
  const [value, setValue] = useState(20);
  const [isIncreasing, setIsIncreasing] = useState(true);

  const useInterval = (callback: () => void, delay: number): void => {
    const savedCallback: any = useRef();

    useEffect(() => {
      savedCallback.current = callback;
    }, [callback]);

    useEffect((): any => {
      const tick = () => {
        savedCallback.current();
      };
      if (delay !== null) {
        let id = setInterval(tick, delay);
        return () => clearInterval(id);
      }
      return null;
    }, [delay]);
  };

  useInterval(() => {
    setValue(val => {
      if (isIncreasing && val < 90) {
        return val + 1;
      } else if (!isIncreasing && val === 20) {
        setIsIncreasing(true);
        return val + 1;
      } else if (isIncreasing && val === 90) {
        setIsIncreasing(false);
        return val - 1;
      } else {
        return val - 1;
      }
    });
  }, 100);

  return (
    <div className="flex items-center justify-center p-12 relative w-32 h-32">
      <Meter
        type="circle"
        size="lg"
        value={value}
        color={value > 50 ? "danger" : "primary"}
        aria-label="Expense limit"
        showValueLabel={true}
        classNames={{
          svg: "w-24 h-24",
          value: "text-2xl font-bold"
        }}
      />
    </div>
  );
};

export default {
  title: "webApps/Meter",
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

export const _Meter = () => <MeterDemo />;
