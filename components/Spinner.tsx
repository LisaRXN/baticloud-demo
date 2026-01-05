interface SpinnerProps {
  text?: string;
  className?: string;
}

const Spinner = ({ text, className}: SpinnerProps) => {
  return (
    <div className={`${className} m-auto flex flex-col gap-10 items-center justify-center`}>
      {text && <p className="text-mypurple font-semibold">
        {text}
      </p>}
      <i className="fa-solid fa-spinner text-2xl animate-spin text-mypurple"></i>
    </div>
  );
};

export default Spinner;
