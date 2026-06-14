import React, { useState, useEffect } from "react";
import { Icon } from "../Icon";

export interface Key {
  label: any;
  value?: string;
  transform?: (value: string) => string;
  disabled?: (value: string) => boolean;
}

const NUMERIC_KEYS: Key[] = [
  { label: "0", value: "0" },
  ...[...Array(9).keys()].map(val => ({
    label: String(val + 1),
    value: String(val + 1)
  }))
];

export const DEL_KEY: Key = {
  label: () => <Icon icon="backspace" color="danger" a11yTitle="Delete" />,
  transform: (value: string) => (value.length > 0 ? value.slice(0, -1) : value),
};

export const DOT_KEY: Key = {
  label: ".",
  value: ".",
  disabled: (value: string) => /\./g.test(value)
};

export const INT_KEYPAD: Key[] = [...NUMERIC_KEYS, DEL_KEY];
export const FLOAT_KEYPAD: Key[] = [...NUMERIC_KEYS, DOT_KEY, DEL_KEY];

export interface KeypadProps {
  onChange: (value: string) => void;
  keys?: Key[];
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "text-sm w-10 h-10",
  md: "text-base w-12 h-12",
  lg: "text-xl w-16 h-16",
};

export const KeyPad: React.FC<KeypadProps> = ({ keys = INT_KEYPAD, onChange, disabled = false, size = "md" }) => {
  const [value, setValue] = useState("");
  
  useEffect(() => {
    onChange(value);
  }, [value, onChange]);

  const handleClick = (key: Key) => {
    if (key.value) {
      setValue(val => val + key.value);
    } else if (key.transform) {
      setValue(key.transform);
    }
  };

  return (
    <div className="flex flex-wrap flex-row justify-evenly w-full max-w-sm">
      {keys.map((key, idx) => {
        const isDisabled = disabled || (key.disabled ? key.disabled(value) : false);
        return (
          <button
            key={key.value || idx}
            disabled={isDisabled}
            onClick={() => handleClick(key)}
            className={`flex items-center justify-center m-2 rounded-full bg-default-100 hover:bg-default-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${sizeMap[size]}`}
          >
            {typeof key.label === "function" ? key.label() : key.label}
          </button>
        );
      })}
    </div>
  );
};

export default KeyPad;
