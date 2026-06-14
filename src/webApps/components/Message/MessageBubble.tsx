import React from "react";

export interface MessageBubbleProps {
  right?: boolean;
  color?: "primary" | "secondary" | "success" | "warning" | "danger" | "default";
  children?: React.ReactNode;
}

const colorMap = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  danger: "bg-danger text-danger-foreground",
  default: "bg-default-100 text-foreground",
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ right = false, color = "default", children }) => {
  const bgClass = colorMap[color] || colorMap.default;

  return (
    <div className={`relative p-4 rounded-xl ${bgClass} shadow-sm max-w-lg mb-4`}>
      {children}
      <div 
        className={`absolute w-4 h-4 top-full -translate-y-1/2 rotate-45 ${bgClass.split(' ')[0]}`}
        style={{ [right ? 'right' : 'left']: '2rem' }}
      />
    </div>
  );
};

export default MessageBubble;
