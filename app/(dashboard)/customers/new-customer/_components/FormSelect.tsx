"use client";

import { ChangeEvent } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FormSelectProps {
  registration: UseFormRegisterReturn;
  error?: FieldError;
  label?: string;
  options: { value: string; label: string }[];
  required?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  isFloating?: boolean;
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
}

const FormSelect = ({
  registration,
  label,
  options = [],
  error,
  required = false,
  disabled = false,
  className = "",
  placeholder = "Sélectionner",
  isFloating,
  onChange,
}: FormSelectProps) => {
  return (
    <div className={`flex flex-col ${className}`}>
      {label && (
        <label
          className={`text-sm font-semibold mb-1 ${
            error ? "text-red-500" : "text-gray-700"
          }`}
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          {...registration}
          onChange={(e) => {
            registration.onChange(e); 
            onChange?.(e);
          }}
          disabled={disabled}
          className={`appearance-none border rounded-lg  ${
            isFloating ? "px-3 pt-5 pb-1.5" : "p-3"
          } focus:outline-none focus:ring-2 focus:ring-mypurple w-full ${
            error ? "border-rose-500" : "border-zinc-300"
          }`}
        >
          <option value="select" disabled>
            {placeholder}
          </option>

          {options?.map((option, index) => (
            <option key={`option-${index}`} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <i className="fa-solid fa-chevron-down absolute top-1/2 -translate-y-1/2 right-2 text-xs text-mygrey" />
        <span
          className={`
            absolute left-3 transition-all duration-200 pointer-events-none text-sm
            ${
              isFloating
                ? "text-xs top-1 text-mypurple"
                : "text-zinc-400 top-1/2 -translate-y-1/2"
            }
          `}
        >
          {placeholder}
          {required && !disabled && <span className="text-rose-500">*</span>}
        </span>
      </div>
      {error && <span className="text-rose-500 text-sm">{error?.message}</span>}{" "}
    </div>
  );
};

export default FormSelect;
