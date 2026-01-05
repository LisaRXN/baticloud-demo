import Image from "next/image";

interface CustomerLabelPros {
  name: string;
  logo?: string;
}
const CustomerLabel = ({ name, logo }: CustomerLabelPros) => {
  return (
    <div className="flex items-center gap-4">
      {logo ? (
        <div className="relative w-[60px] h-[60px] rounded-full p-2 flex items-center justify-center overflow-hidden">
          <Image
            src={logo as string}
            alt="Preview du logo"
            fill
            className="rounded-2xl object-cover"
          />
        </div>
      ) : (
        <div className="w-[60px] h-[60px] rounded-full p-2 bg-linear-to-r from-[#BEA1FD] to-[#EAC6E0] flex items-center justify-center">
          <i className="fa-solid fa-user text-white text-xl" />
        </div>
      )}

      <h1 className="text-[22px] font-bold mb-2 font-jakarta">{name}</h1>
    </div>
  );
};

export default CustomerLabel;
