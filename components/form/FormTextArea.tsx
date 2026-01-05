import { useState } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FormTextAreaProps {
  placeholder?: string;
  registration?: UseFormRegisterReturn;
  rows: number;
  type?: string;
  error?: FieldError;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  value?: string;
  editValue?: string;
}

const FormTextArea = ({
  placeholder,
  registration,
  error,
  label,
  required,
  disabled,
  className,
  rows,
  value,
  editValue,
}: FormTextAreaProps) => {
  const [focused, setFocused] = useState(false);
  const [localValue, setLocalValue] = useState("");

  const isFloating =
    focused || localValue.length > 0 || (editValue?.length ?? 0) > 0;

  return (
    <div
      className={`relative flex text-sm flex-col justify-start rounded-lg ${className}`}
    >
      {label && (
        <label className="mb-1 text-sm font-medium">
          {label}
          {required && <span className="text-rose-500">*</span>}
        </label>
      )}

      <div className="relative flex items-stretch">
        <textarea
          {...registration}
          value={value}
          onChange={(e) => {
            setLocalValue(e.target.value);
            registration?.onChange?.(e);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`peer w-full border rounded-lg px-3 pt-5 pb-1 h-full focus:outline-none focus:ring-2 focus:ring-mypurple  placeholder:text-sm ${
            error ? "border-rose-500" : "border-zinc-300"
          }`}
          disabled={disabled}
          rows={rows}
        />

        <span
          className={`
            absolute left-3 transition-all duration-200 pointer-events-none
            ${
              isFloating ? "text-xs top-1 text-mypurple" : "text-zinc-400 top-3"
            }
          `}
        >
          {placeholder}
          {required && !disabled && <span className="text-rose-500">*</span>}
        </span>
      </div>
      {error && <span className="text-red-500 text-sm">{error?.message}</span>}
    </div>
  );
};

export default FormTextArea;
