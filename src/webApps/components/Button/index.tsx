import React from "react";
import { Button as HeroButton, ButtonProps as HeroButtonProps } from "@heroui/react";

export interface ButtonProps extends HeroButtonProps {}

export const Button: React.FC<ButtonProps> = (props) => {
  return <HeroButton {...props} />;
};
