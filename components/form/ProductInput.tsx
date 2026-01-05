import { useInfiniteQuery } from "@tanstack/react-query";
import { useTokenProvider } from "../providers/token-provider";
import { useEffect, useState } from "react";
import {
  FieldError,
  FieldValues,
  Path,
  PathValue,
  UseFormRegisterReturn,
  UseFormSetValue,
} from "react-hook-form";
import { getProductsFn } from "@/core/infrastructure/gateways/product.gateway";
import { Product } from "@/core/domain/entities/product";

interface ProductInputProps<T extends FieldValues> {
  setValue: UseFormSetValue<T>;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  required: boolean;
}
const ProductInput = <T extends FieldValues>({
  setValue,
  registration,
  required,
  error,
}: ProductInputProps<T>) => {
  const { getToken } = useTokenProvider();
  const [showDropdown, setShowDropdown] = useState(false);
  const [focused, setFocused] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Product | null>(
    null
  );

  const isFloating = focused || search.length > 0;

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const {
    data,
  } = useInfiniteQuery({
    queryKey: ["products", debouncedSearch],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getProductsFn(
        {
          getToken,
          cursor: pageParam || undefined,
        },
        debouncedSearch
      ),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: (previousData) => previousData, //évite les flash, garde les données en cache
  });

  const handleSelect = (product: Product) => {
    setSelectedCustomer(product);
    setValue("customerId" as Path<T>, product.id as PathValue<T, Path<T>>);
    setSearch(product.name);
    setShowDropdown(false);
  };

  const handleBlur = () => {
    setFocused(false);
    setShowDropdown(false);
    if (!selectedCustomer || selectedCustomer.name !== search) {
      setSearch("");
      setSelectedCustomer(null);
      setValue("customerId" as Path<T>, "" as PathValue<T, Path<T>>);
    }
  };

  return (
    <div>
      <div className="relative w-full text-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setShowDropdown(true);
            setSearch(e.target.value);
            setSelectedCustomer(null);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => handleBlur()}
          className={`peer w-full border rounded-lg px-2 pt-4 pb-2 focus:outline-none focus:ring-2 focus:ring-mypurple ${
            error && !selectedCustomer ? "border-rose-500" : "border-zinc-300"
          }`}
        />

        <span
          className={`
            absolute left-2 transition-all duration-200 pointer-events-none
            ${
              isFloating
                ? "text-xs top-0.5 text-mypurple"
                : "text-zinc-400 top-1/2 -translate-y-1/2"
            }
          `}
        >
          Nom du client {required && <span className="text-rose-500">*</span>}
        </span>

        <input type="hidden" {...registration} />

        {(focused || showDropdown) && data && data.pages.length > 0 && (
          <ul className="absolute border mt-1 rounded-lg shadow bg-white w-full z-10 border-zinc-300 max-h-[230px] overflow-scroll">
            {data.pages[0].data.map((c) => (
              <li
                key={c.id}
                onMouseDown={() => handleSelect(c)}
                onClick={() => handleSelect(c)}
                className="p-2 hover:bg-gray-100 cursor-pointer border border-zinc-100"
              >
                {c.name}
              </li>
            ))}
          </ul>
        )}
        {showDropdown && data && data.pages.length == 0 && (
          <ul className="absolute border mt-1 rounded-lg shadow bg-white w-full z-10 border-zinc-300 max-h-[230px] overflow-scroll">
            <li className="p-2 hover:bg-gray-100 cursor-pointer border border-zinc-100">
              Aucun client trouvé
            </li>
          </ul>
        )}
      </div>
      {error && !selectedCustomer && (
        <span className="text-red-500 text-sm">{error?.message}</span>
      )}
    </div>
  );
};

export default ProductInput;
