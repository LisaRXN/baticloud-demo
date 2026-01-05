import { ChangeEventHandler } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FormCheckboxProps {
  registration: UseFormRegisterReturn;
  error?: FieldError;
  label?: string;
  required?: boolean;
  className?: string;
  checked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
}

const FormCheckbox = ({
  registration,
  error,
  label,
  required,
  className,
  onChange,
  checked,
}: FormCheckboxProps) => {

  return (
    <div className={`relative ${className}`}>
        <input
        defaultChecked={checked}
        type="checkbox"
        {...registration}
        onChange={(e)=> {
            registration.onChange(e)
            onChange?.(e); 
        }

        }
        className="w-4 h-4 border border-gray-300 rounded accent-mypurple"
        />
      {label && (
        <label className="text-sm font-medium">
          {label}
          {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      {error && <span className="text-red-500 text-sm">{error?.message}</span>}
    </div>
  );
};

export default FormCheckbox;
