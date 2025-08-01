"use client";

import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

export default function Button({ variant = "default", className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        variant === "default"
          ? "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
          : "border border-gray-300 hover:bg-gray-100 focus:ring-gray-500",
        className
      )}
    />
  );
}
