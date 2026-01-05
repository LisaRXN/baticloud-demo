import { UseFormRegisterReturn } from "react-hook-form";

interface CheckboxProps {
  id?: string;
  text: string;
  type?: string;
  registration?: UseFormRegisterReturn;
  disabled?:boolean;
}

const Checkbox = ({ id, text, registration, type="checkbox", disabled }: CheckboxProps) => {
  return (
    <div className="flex items-center gap-2">
      <input
        {...registration}
        value={id} 
        id={id}
        aria-describedby={id}
        type={type}
        className="w-4 h-4 border border-gray-300 rounded accent-mypurple"
        disabled={disabled}
      />
      <label htmlFor={id} className="text-sm">
        {text}
      </label>
    </div>
  );
};

export default Checkbox;
