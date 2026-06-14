import React, { HTMLAttributes } from "react";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  margin?: string | any;
}

const levelClasses = {
  1: "text-4xl font-bold mb-4",
  2: "text-3xl font-bold mb-4",
  3: "text-2xl font-bold mb-3",
  4: "text-xl font-bold mb-2",
  5: "text-lg font-bold mb-2",
  6: "text-base font-bold mb-1",
};

export const Heading: React.FC<HeadingProps> = ({ level = 1, className = "", children, ...props }) => {
  const Tag = `h${level}`;
  return React.createElement(
    Tag,
    { className: `${levelClasses[level]} ${className}`, ...props },
    children
  );
};
