import { useState } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FormInputProps {
  placeholder?: string;
  registration?: UseFormRegisterReturn;
  type?: string;
  step?: string;
  error?: FieldError;
  label?: string;
  value?: string | number;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  editValue?: string | number | boolean;
  setData?: React.Dispatch<React.SetStateAction<string>>;
}

const FormInput = ({
  placeholder,
  registration,
  type = "text",
  step,
  error,
  value,
  label,
  required,
  disabled,
  className,
  editValue,
  setData,
}: FormInputProps) => {
  const [focused, setFocused] = useState(false);
  const [localValue, setLocalValue] = useState("");
  const isFloating =
    focused || localValue.length > 0 || (editValue?.toString().length ?? 0) > 0;

  return (
    <div className={`relative flex flex-col rounded-lg flex-1 w-full`}>
      {label && (
        <label className="mb-1 text-sm font-medium">
          {label}
          {required && <span className="text-rose-500">*</span>}
        </label>
      )}

      <div className="relative w-full">
        <input
          min={0}
          value={value}
          {...registration}
          type={type}
          onChange={(e) => {
            if (setData) setData(e.target.value);
            setLocalValue(e.target.value);
            registration?.onChange?.(e);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${className} peer w-full border rounded-lg px-3 pt-5 pb-1.5 focus:outline-none focus:ring-2 focus:ring-mypurple ${
            error ? "border-rose-500" : "border-zinc-300"
          }`}
          disabled={disabled}
          step={step}
        />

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
      {error && <span className="text-red-500 text-sm">{error?.message}</span>}
    </div>
  );
};

export default FormInput;
