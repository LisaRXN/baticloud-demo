import { useState } from "react";

interface InputProps {
  id: string;
  label?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  errors?: Record<string, string[] | undefined>;
  className?: string;
  defaultValue?: string;
  onBlur?: () => void;
}

const Input = ({
  id,
  label,
  type,
  placeholder,
  required,
  disabled,
  errors,
  className,
  defaultValue,
}: InputProps) => {
  const [focused, setFocused] = useState(false);
  const [localValue, setLocalValue] = useState("");
  const isFloating = focused || localValue.length > 0;

  return (
    <div className={`relative flex flex-col`}>
      {label && (
        <label className="mb-1 text-sm font-medium">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className={`relative`}>
        <input
          id={id}
          name={id}
          type={type}
          onChange={(e) => {
            setLocalValue(e.target.value);
          }}
          defaultValue={defaultValue}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${className} peer w-full border rounded-lg px-3 pt-4 pb-2 focus:outline-none focus:ring-2 focus:ring-mypurple ${
            errors ? "border-red-500" : "border-zinc-300"
          }`}
          disabled={disabled}
        />

        <span
          className={`
              absolute left-2 transition-all duration-200 pointer-events-none
              ${
                isFloating
                  ? "text-xs top-0.5 text-mypurple"
                  : "text-zinc-400 top-1/2 -translate-y-1/2"
              }
            `}
        >
          {placeholder}
        </span>
      </div>
      {/* <FormErrors id={id} errors={errors} /> */}
      {errors && <span className="text-red-500 text-sm">{errors?.message}</span>}
    </div>
  );
};

export default Input;
