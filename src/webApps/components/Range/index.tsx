import React from "react";
import { Slider as HeroSlider, SliderProps as HeroSliderProps } from "@heroui/react";

export interface RangeInputProps extends HeroSliderProps {}

export function RangeInput(props: RangeInputProps) {
  return (
    <HeroSlider.Root {...props}>
      <HeroSlider.Track>
        <HeroSlider.Fill />
        <HeroSlider.Thumb />
      </HeroSlider.Track>
    </HeroSlider.Root>
  );
}
