interface ServiceFormProps {
    index: number;
}

const ServiceForm = ({index}: ServiceFormProps) => {
  return (
    <div className="p-5 rounded-xl bg-zinc-100">
      <div className="flex gap-2 font-semibold items-center">
        <i className="fa-solid fa-toolbox" />
        <p>Prestation n°{index+1}</p>
      </div>
    </div>
  );
};

export default ServiceForm;
