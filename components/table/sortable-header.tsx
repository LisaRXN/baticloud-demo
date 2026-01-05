"use client";

import {SortDirection } from "@/core/ports/quote.repository";

interface SortableHeaderProps<TSortField> {
  label: string;
  sortField: TSortField;
  currentSortField: TSortField | null;
  currentSortDir: SortDirection | null;
  onSort: (field: TSortField, direction: SortDirection | null) => void;
  className?: string;
}

const SortableHeader = <TSortField,> ({
  label,
  sortField,
  currentSortField,
  currentSortDir,
  onSort,
  className = "",
}: SortableHeaderProps<TSortField>) => {
  const isActive = currentSortField === sortField;
  const isAsc = isActive && currentSortDir === SortDirection.ASC;
  const isDesc = isActive && currentSortDir === SortDirection.DESC;

  const handleClick = () => {
    if (!isActive || currentSortDir === null) {
      // Not sorted or cleared -> Set to ASC
      onSort(sortField, SortDirection.ASC);
    } else if (isAsc) {
      // Currently ASC -> Set to DESC
      onSort(sortField, SortDirection.DESC);
    } else {
      // Currently DESC -> Clear (set to null)
      onSort(sortField, null);
    }
  };

  return (
    <th
      onClick={handleClick}
      className={`cursor-pointer select-none transition-colors ${className}`}
    >
      <div className="flex items-center gap-2">
        <span>{label}</span>
        <div className="flex flex-col w-3">
          {isActive ? (
            <>
              {isAsc && (
                <i className="fa-solid fa-chevron-up text-[10px] text-mypurple" />
              )}
              {isDesc && (
                <i className="fa-solid fa-chevron-down text-[10px] text-mypurple" />
              )}
            </>
          ) : (
            <i className="fa-solid fa-sort text-[10px] text-gray-400" />
          )}
        </div>
      </div>
    </th>
  );
};

export default SortableHeader;
