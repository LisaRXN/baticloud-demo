import { Customer } from "@/core/domain/entities/customer";

interface CustomerInvoiceProps {
  customer: Customer;
}

const CustomerInvoice = ({ customer }: CustomerInvoiceProps) => {

  console.log(customer);
  return (
    <div className="flex-1 rounded-xl p-5 border border-zinc-300 w-full">
      <div className="flex items-start justify-between mb-2 ">
        <h2 className="text-lg font-semibold font-jakarta">
          Historique de facturation
        </h2>
        <button className="flex items-center justify-center gap-1  py-1.5 px-2.5 text-mypurple text-sm border border-zinc-300 rounded-xl hover:bg-mypurple hover:border-mypurple hover:text-white transition-colors duration-300 cursor-pointer">
          <p className="font-semibold">Nouveau</p>
          <i className="fa-solid fa-chevron-down" />
        </button>
      </div>
      <div className="flex items-center justify-start gap-3 w-full">
        <div className="w-[45px] h-[45px] rounded-full p-2 bg-linear-to-r from-mypurple to-mypurple2 flex items-center justify-center">
          <i className="fa-solid fa-credit-card text-white" />
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="font-semibold text-sm ">Aucune facturation</h1>
          <p className="text-mygrey text-xs">
            Ce client n{"'"}a pas été encore facturé
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerInvoice;
