const DateForm = () => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2 font-semibold">
        <i className="fa-solid fa-calendar" />
        <p>Date des travaux</p>
      </div>
      <div className="flex items-center justify-start">
        <div
          className={` border-zinc-300 px-5 py-3 text-center rounded-l-lg border text-sm cursor-pointer`}
        >
          Ponctuel
        </div>
        <div
          className={` border-zinc-300 px-5 py-3 text-center rounded-l-lg border text-sm cursor-pointer`}
        >
          Récurent
        </div>
      </div>
    </div>
  );
};

export default DateForm;
