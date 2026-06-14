import React from "react";
import { TextArea as HeroTextarea } from "@heroui/react/textarea";

export interface TextAreaProps {
  [key: string]: any;
}

export function TextArea(props: TextAreaProps) {
  return <HeroTextarea {...props} />;
}
