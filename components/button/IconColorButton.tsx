"use client";

import { useState } from "react";

interface IconColorButtonProps {
  name: string;
  type?: "submit" | "button";
  variant?: "delete" | "default";
  icon?: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

const IconColorButton = ({
  name,
  type,
  variant,
  icon,
  className,
  disabled,
  onClick,
}: IconColorButtonProps) => {
  let style: string = "";
  const [selected, setSelected]=useState(false);

  switch (variant) {
    case "delete":
      style = "text-white bg-rose-500 hover:bg-rose-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
      break;
    case "default":
      style = `bg-gradient-to-r from-mypurple to-mypurple2 text-white hover:bg-linear-to-r hover:from-[#6720f4] hover:to-[#8d5df4] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer `;
      break;
    default:
      style = `text-mypurple border hover:border-mypurple duration-200 ${selected ? "border-mypurple" : "border-zinc-300"}`;
  }

  return (
    <button
      type={type}
      onClick={ () => {
        if(onClick) onClick();
        setSelected(!selected);
      }
      }
      disabled={disabled}
      className={`${style} whitespace-nowrap cursor-pointer text-sm font-semibold p-2 rounded-lg hover:bg-linear-to-r disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {icon && <i className={`fa-solid ${icon} text-xs mr-2`} />}
      {name}
    </button>
  );
};

export default IconColorButton;
