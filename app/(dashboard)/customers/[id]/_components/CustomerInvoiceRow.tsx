import JobStatus from "@/components/status/JobStatus";
import { Invoice } from "@/core/domain/entities/invoice";
import { shortFormat } from "@/core/utils/dateFormat";
import priceFormat from "@/core/utils/priceFormat";

interface CustomerInvoiceRowProps {
  invoice: Invoice;
}

const CustomerInvoiceRow = ({ invoice }: CustomerInvoiceRowProps) => {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 w-full">
      <div className="flex flex-col lg:flex-row gap-2 items-start lg:items-center">
        <h1 className="font-semibold text-sm">{invoice.jobTitle}</h1>
        <div className="flex gap-2 text-sm text-mygrey">
          <span>-</span>
          <span>{shortFormat(invoice.dueDate)}</span>
          <span>-</span>
          <span>{priceFormat(invoice.totalAmount)}</span>
        </div>
      </div>
      <JobStatus status={invoice.status} type="invoice" />
    </div>
  );
};


export default CustomerInvoiceRow;
