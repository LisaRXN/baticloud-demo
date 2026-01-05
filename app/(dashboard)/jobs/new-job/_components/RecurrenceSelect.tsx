import { useState } from "react";

interface RecurrenceSelectProps {
  disabled?: boolean;
}


const RecurrenceSelect = ({disabled}:RecurrenceSelectProps) => {
  const [recurrenceJob, setRecurrenceJob] = useState(false);

  const toggleRecurrence = (value: boolean) => {
    if(!disabled){
      setRecurrenceJob(value)
    }
  }

  return (
    <div className="flex items-center justify-start">
      <div
        onClick={() => toggleRecurrence(false)}
        className={`${
          recurrenceJob === false
            ? "border-mypurple font-semibold bg-myviolet3"
            : "border-zinc-300"
        } px-5 py-2 text-center rounded-l-lg border text-sm cursor-pointer`}
      >
        Ponctuel
      </div>
      <div
        onClick={() => toggleRecurrence(false)}
        className={`${
          recurrenceJob === true
            ? "border-mypurple font-semibold bg-myviolet3"
            : "border-zinc-300"
        } px-5 py-2 text-center rounded-r-lg border text-sm cursor-pointer`}
      >
        Récurent
      </div>
    </div>
  );
};

export default RecurrenceSelect;
