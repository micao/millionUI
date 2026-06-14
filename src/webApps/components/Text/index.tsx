import React, { HTMLAttributes } from "react";

export interface TextProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: "primary" | "secondary" | "success" | "warning" | "danger" | "default";
  weight?: "normal" | "bold" | "semibold" | "light";
}

const sizeMap = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
};

const colorMap = {
  primary: "text-primary",
  secondary: "text-secondary",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  default: "text-foreground",
};

const weightMap = {
  normal: "font-normal",
  bold: "font-bold",
  semibold: "font-semibold",
  light: "font-light",
};

export const Text: React.FC<TextProps> = ({ size = "md", color = "default", weight = "normal", className = "", ...props }) => {
  return (
    <span className={`${sizeMap[size]} ${colorMap[color]} ${weightMap[weight]} ${className}`} {...props} />
  );
};
