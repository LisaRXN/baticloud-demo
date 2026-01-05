import React from "react";

interface FromDateProps {
  setFromDate: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
}

const FromDate = ({ className, setFromDate }: FromDateProps) => {
  return (
    <input
      onChange={(e) => setFromDate(e.target.value)}
      type="date"
      placeholder="Depuis"
      className={`${className} lg:w-[200px] h-[45px] peer w-full border border-zinc-300 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-mypurple
   `}
    />
  );
};

export default FromDate;
