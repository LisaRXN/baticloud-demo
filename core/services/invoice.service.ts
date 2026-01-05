export class InvoiceService {
  saveFilter = (
    search: string | null,
    sort: string | null,
    startDate: string | null,
    endDate: string | null
  ) => {
    if (search != null) {
      localStorage.setItem("invoice-search", search);
    }
    if (sort != null) {
      localStorage.setItem("invoice-sort", sort);
    }
    if (startDate != null) {
      localStorage.setItem("invoice-startDate", startDate);
    }
    if (endDate != null) {
      localStorage.setItem("invoice-endDate", endDate);
    }
  };

  loadFilter = () => {
    const search = localStorage.getItem("invoice-search");
    const sort = localStorage.getItem("invoice-sort");
    const startDate = localStorage.getItem("invoice-startDate");
    const endDate = localStorage.getItem("invoice-endDate");
    return { search, sort, startDate, endDate };
  };

  clearFilter() {
    localStorage.removeItem("invoice-search");
    localStorage.removeItem("invoice-sort");
    localStorage.removeItem("invoice-startDate");
    localStorage.removeItem("invoice-endDate");
  }
}
