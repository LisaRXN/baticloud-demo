interface PenButtonProps {
    onClick: () => void;
}
const PenButton = ({ onClick }: PenButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="self-start flex items-center justify-center gap-1  p-1.5 text-mypurple text-xs border border-zinc-300 rounded-lg hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-200 cursor-pointer"
    >
      <i className="fa-solid fa-pen" />
    </button>
  );
};

export default PenButton;
