import { InvoiceLineItem } from "@/core/domain/entities/invoiceDetail";
import { Material } from "@/core/domain/entities/material";
import { LineItem } from "@/core/domain/entities/quote";
import { QuotesService } from "@/core/services/quotes.service";
import priceFormat from "@/core/utils/priceFormat";

interface PrestationProps {
  prestation: LineItem | Material | InvoiceLineItem;
  index: number;
  length?: number;
}
const Prestation = ({ prestation, index, length }: PrestationProps) => {
  const quotesService = new QuotesService();
  const total = quotesService.totalItem(
    prestation.unitPrice,
    prestation.quantity
  ) || 0;

  return (
    <tbody className="text-sm">
      <tr
  className={`
    ${index % 2 === 0 ? "bg-zinc-50" : ""}
    ${length && index !== length - 1 ? "border-b border-zinc-300" : ""}
    my-auto
  `}
      >
        <td className="px-2 py-2">
          <div className="">
            <p className="font-semibold">{prestation.title}</p>
            <p>{prestation.description}</p>
          </div>
        </td>
        <td className="px-2 py-2 text-center">{prestation.quantity}</td>
        <td className="px-2 py-2 text-center">{prestation.unitPrice}</td>
        <td className="px-2 py-2 text-center">{priceFormat(total)}</td>
      </tr>
    </tbody>
  );
};

export default Prestation;
