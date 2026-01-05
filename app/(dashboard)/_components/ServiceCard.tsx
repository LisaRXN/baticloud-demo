"use client";

interface ServiceCardProps {
  service: string;
  icon: string;
  files: number;
  colors: string[];
}

const ServiceCard = ({service, icon, files, colors}: ServiceCardProps) => {

  return (
    <div className={`relative flex-1 flex flex-col min-w-[200px] min-h-[140px] items-start justify-between p-5 ${colors[2]} rounded-2xl shadow-sm`}>
    <span  className={`absolute left-0 top-5 h-[40px] w-[4px] ${colors[0]}`}/>
      <div className="flex items-start justify-start gap-5 max-w-[150px]">
        <div className={`min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center ${colors[1]}`}>
          <i className={`fa-solid fa-${icon} ${colors[3]}`} />
        </div>
        <h2 className="text-[20px] font-bold leading-6 font-jakarta ">
          {service}
        </h2>
      </div>
      <div className="flex items-center justify-between w-full">
        <span className="text-mygrey text-sm font-semibold">Items disponibles</span>
        <span className="font-extrabold text-[22px] font-jakarta ">{files}</span>
      </div>
    </div>
  );
};
export default ServiceCard;
