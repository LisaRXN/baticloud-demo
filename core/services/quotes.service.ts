import { LineItem } from "../domain/entities/quote";

export class QuotesService {
  totalItem = (quantity: number, cost: number) => {
    if (quantity && cost) {
      return quantity * cost;
    } else {
      return "";
    }
  };
  totalPrice = (items: LineItem[]) => {
    let total = 0;

    items.forEach((i) => {
      if (i.quantity && i.unitPrice) {
        total += i.quantity * i.unitPrice;
      }
    });
    return total;
  };

  accountPrice = (total: number, percent: number) => {
    if (!total) return 0;
    return percent ? (total * percent) / 100 : 0;
  };

  taxRate = (taxType: string) => {
    switch (taxType) {
      case "STANDARD":
        return 20;
      case "REDUCED":
        return 10;
      case "SUPER_REDUCED":
        return 5.5;
      case "EXEMPT":
        return 0;
    }
  };

  getTaxOptions = () => {
    const options = [
      { value: "STANDARD", label: "20%" },
      { value: "REDUCED", label: "10%" },
      { value: "SUPER_REDUCED", label: "5,5%" },
      { value: "EXEMPT", label: "0%" },
    ];
    return options;
  };

  saveFilter = (
    search: string | null,
    sort: string | null,
    startDate: string | null,
    endDate: string | null
  ) => {
    if (search != null) {
      localStorage.setItem("quote-search", search);
    }
    if (sort != null) {
      localStorage.setItem("quote-sort", sort);
    }
    if (startDate != null) {
      localStorage.setItem("quote-startDate", startDate);
    }
    if (endDate != null) {
      localStorage.setItem("quote-endDate", endDate);
    }
  };
  
  loadFilter = () => {
    const search = localStorage.getItem("quote-search");
    const sort = localStorage.getItem("quote-sort");
    const startDate = localStorage.getItem("quote-startDate");
    const endDate = localStorage.getItem("quote-endDate");
    return { search, sort, startDate, endDate };
  };

  clearFilter() {
    localStorage.removeItem("quote-search");
    localStorage.removeItem("quote-sort");
    localStorage.removeItem("quote-startDate");
    localStorage.removeItem("quote-endDate");
  }

}
