import React from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <label htmlFor={id} className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
        <input
          id={id}
          ref={ref}
          {...props}
          className={clsx(
            "w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2",
            error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-blue-500",
            "dark:bg-gray-900 dark:text-white"
          )}
        />
        {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
