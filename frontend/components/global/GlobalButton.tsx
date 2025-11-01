"use client";

import React from "react";
import { Button } from "@heroui/react";

interface GlobalButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  variant?: "solid" | "bordered" | "flat" | "faded" | "light" | "ghost" | "shadow";
  size?: "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  className?: string;
  isLoading?: boolean;
  isDisabled?: boolean;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const GlobalButton: React.FC<GlobalButtonProps> = ({
  children,
  type = "button",
  color = "primary",
  variant = "solid",
  size = "md",
  radius = "md",
  className = "",
  isLoading = false,
  isDisabled = false,
  startContent,
  endContent,
  onClick,
}) => {
  return (
    <Button
      type={type}
      color={color}
      variant={variant}
      size={size}
      radius={radius}
      className={`w-full font-medium ${className}`}
      isLoading={isLoading}
      isDisabled={isDisabled}
      startContent={startContent}
      endContent={endContent}
      onClick={onClick}
    >
      {children}
    </Button>
  );
};

export default GlobalButton;
