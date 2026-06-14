import React, { HTMLAttributes } from "react";

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  htmlFor?: string;
  error?: string;
}

export const FormField: React.FC<FormFieldProps> = ({ label, htmlFor, error, children, className = "", ...props }) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`} {...props}>
      {label && <label htmlFor={htmlFor} className="text-sm font-medium">{label}</label>}
      {children}
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
};
