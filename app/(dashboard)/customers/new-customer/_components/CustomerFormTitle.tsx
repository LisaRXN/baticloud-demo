
interface CustomerFormTitleProps{
    title: string;
    icon: string;
}
const CustomerFormTitle = ({title, icon}: CustomerFormTitleProps) => {
  return (
    <div className="flex items-center gap-4">
      <div className="w-[40px] h-[40px] rounded-full p-2 bg-linear-to-r from-[#BEA1FD] to-[#EAC6E0] flex items-center justify-center">
        <i className={`fa-solid ${icon} text-white text-xl`} />
      </div>
      <h1 className="text-[18px] font-semibold font-jakarta">
        {title}
      </h1>
    </div>
  );
};
export default CustomerFormTitle;
