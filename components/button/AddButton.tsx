interface AddButtonProps {
  name: string;
  type?: "submit" | "button";
  icon?: string;
  variant?: string;
  className?: string;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const AddButton = ({
  name,
  type="button",
  icon="fa-plus",
  className,
  disabled,
  variant="default",
  onClick,
}: AddButtonProps) => {
  let style: string = "";

  switch (variant) {
    case "delete":
      style = "text-rose-500 text-sm border border-zic-300 rounded-xl hover:bg-rose-500 hover:border-rose-500 hover:tetx-white  ";
      break;
    case "default":
      style = `text-mypurple text-sm border border-zic-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white  `;
      break;
    default:
      style = `text-mypurple text-sm border border-zic-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white `;
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${className} ${style} self-start flex items-center justify-center gap-1  p-1 px-2 text-mypurple text-sm border border-zic-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed cursor-pointer`}
    >
      <i className={`fa-solid ${icon}`} />
      <p className="font-semibold">{name}</p>
    </button>
  );
};

export default AddButton;
