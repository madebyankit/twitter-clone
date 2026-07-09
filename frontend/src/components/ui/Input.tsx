import React from "react";
import type { Input as InputProps } from "@/types/Input";
import { cn } from "@/utils/cn";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, inputClass, error, ...props }, ref) => {
    const inputStyle = cn(
      "block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/20 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6",
      inputClass,
    );

    return (
      <div>
        {label && (
          <label
            htmlFor={props.name}
            className="block text-sm/6 font-medium text-gray-100"
          >
            {label}
          </label>
        )}

        <div className="mt-2">
          <input id={props.name} className={inputStyle} ref={ref} {...props} />
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
