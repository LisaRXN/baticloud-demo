import JobStatus from "@/components/status/JobStatus";
import { QuoteSummary } from "@/core/domain/entities/quoteSummary";
import { shortFormat } from "@/core/utils/dateFormat";
import priceFormat from "@/core/utils/priceFormat";

interface CustomerQuoteRowProps {
  quote: QuoteSummary;
}

const CustomerQuoteRow = ({ quote }: CustomerQuoteRowProps) => {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 w-full">
      <div className="flex flex-col lg:flex-row gap-2 items-start lg:items-center">
        <h1 className="font-semibold text-sm">{quote.title}</h1>
        <div className="flex gap-2 text-sm text-mygrey">
          <span>-</span>
          <span>{shortFormat(quote.quoteDate)}</span>
          <span>-</span>
          <span>{priceFormat(quote.totalAmount)}</span>
        </div>
      </div>
      <JobStatus status={quote.status} type="quote" />
    </div>
  );
};


export default CustomerQuoteRow;
