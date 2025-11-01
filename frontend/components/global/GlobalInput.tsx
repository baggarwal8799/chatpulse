"use client";

import React from "react";
import { Input } from "@heroui/react";

interface GlobalInputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  variant?: "flat" | "bordered" | "faded" | "underlined";
  className?: string;
  value?: string;
  defaultValue?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  register?: any; // react-hook-form register
  name?: string; // field name for register
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

const GlobalInput: React.FC<GlobalInputProps> = ({
  label,
  type = "text",
  placeholder,
  color = "default",
  variant = "bordered",
  className = "",
  value,
  defaultValue,
  error,
  disabled = false,
  required = false,
  register,
  name,
  onChange,
  onBlur,
}) => {
  const inputProps = register && name ? register(name) : {};

  return (
    <div className={`w-full ${className}`}>
      <Input
        {...inputProps}
        type={type}
        label={label}
        placeholder={placeholder}
        variant={variant}
        color={error ? "danger" : color}
        value={value}
        defaultValue={defaultValue}
        isDisabled={disabled}
        isRequired={required}
        onChange={onChange}
        onBlur={onBlur}
        className="w-full"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default GlobalInput;
