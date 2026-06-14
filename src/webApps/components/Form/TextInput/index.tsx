import React from "react";
import { Input as HeroInput, InputProps as HeroInputProps } from "@heroui/react";

export interface TextInputProps extends HeroInputProps {}

export function TextInput(props: TextInputProps) {
  return <HeroInput {...props} />;
}
