interface TrashButtonProps {
    onClick: () => void;
}
const TrashButton = ({ onClick }: TrashButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="self-start flex items-center justify-center gap-1  p-1.5 text-pink-500 text-xs border border-zinc-300 rounded-lg hover:bg-pink-500 hover:border-pink-500 hover:text-white transition-colors duration-200 cursor-pointer"
    >
      <i className="fa-solid fa-trash" />
    </button>
  );
};

export default TrashButton;
