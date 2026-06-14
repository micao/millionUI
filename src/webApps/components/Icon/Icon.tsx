import React from "react";

export interface IconProps {
  icon: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: "primary" | "secondary" | "success" | "warning" | "danger" | "default";
  a11yTitle?: string;
  light?: boolean;
  className?: string;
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

export const Icon: React.FC<IconProps> = ({ icon, size = "md", color = "default", a11yTitle, light, className = "" }) => {
  const iconClass = `fa${light ? "l" : ""} fa-${icon} fa-fw`;
  const sizeClass = sizeMap[size] || "text-base";
  const colorClass = colorMap[color] || "";

  return (
    <i 
      className={`${iconClass} ${sizeClass} ${colorClass} inline-block align-middle ${className}`} 
      aria-label={a11yTitle} 
    />
  );
};
