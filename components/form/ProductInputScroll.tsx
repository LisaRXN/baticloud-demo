import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useTokenProvider } from "../providers/token-provider";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  FieldError,
  FieldValues,
  Path,
  PathValue,
  UseFormRegisterReturn,
  UseFormSetValue,
} from "react-hook-form";
import {
  getProductByIdFn,
  getProductsFn,
} from "@/core/infrastructure/gateways/product.gateway";
import { Product } from "@/core/domain/entities/product";

interface ProductInputScrollProps<T extends FieldValues> {
  setValue: UseFormSetValue<T>;
  registration?: UseFormRegisterReturn;
  error?: FieldError;
  required?: boolean;
  className?: string;
  index?: number;
  disabled?: boolean;
  editValue?: boolean | string;
  productId?: string;
}
const ProductInputScroll = <T extends FieldValues>({
  setValue,
  required,
  error,
  index,
  className,
  disabled,
  editValue,
  productId,
  registration,
}: ProductInputScrollProps<T>) => {
  const { getToken } = useTokenProvider();
  const [showDropdown, setShowDropdown] = useState(false);
  const [focused, setFocused] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const dropdownRef = useRef<HTMLUListElement | null>(null);

  const isFloating =
    focused || search.length > 0 || (editValue?.toString().length ?? 0) > 0;

  const { data: product } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductByIdFn(getToken, productId!),
    enabled: !!productId,
  });

  useEffect(() => {
    if (product) {
      setSearch(product.name);
      setSelectedProduct(product);
    }
  }, [product]);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["products", debouncedSearch],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getProductsFn(
        { getToken, cursor: pageParam || undefined },
        debouncedSearch
      ),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: (previousData) => previousData, //évite les flash, garde les données en cache
  });

  // Gestion de l'infinite scroll
  useEffect(() => {
    const ul = dropdownRef.current;
    if (!ul) return;

    const handleScroll = () => {
      if (
        ul.scrollTop + ul.clientHeight >= ul.scrollHeight - 10 &&
        hasNextPage &&
        !isFetchingNextPage
      ) {
        fetchNextPage();
      }
    };

    ul.addEventListener("scroll", handleScroll);
    return () => ul.removeEventListener("scroll", handleScroll);
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleSelect = useCallback(
    (product: Product) => {
      console.log("PRODUCT", product);
      setValue(
        `lineItems.${index}.lineItemType` as Path<T>,
        product.productType as PathValue<T, Path<T>>,
        { shouldDirty: true }
      );
      setValue(
        `lineItems.${index}.title` as Path<T>,
        product.name as PathValue<T, Path<T>>,
        { shouldDirty: true }
      );
      setValue(
        `lineItems.${index}.description` as Path<T>,
        product.description as PathValue<T, Path<T>>,
        { shouldDirty: true }
      );
      setValue(
        `lineItems.${index}.unitPrice` as Path<T>,
        product.basePrice as PathValue<T, Path<T>>,
        { shouldDirty: true }
      );
      setValue(
        `lineItems.${index}.quantity` as Path<T>,
        1 as PathValue<T, Path<T>>,
        { shouldDirty: true }
      );
      setValue(
        `lineItems.${index}.unitOfMeasure` as Path<T>,
        product.unitOfMeasure
          ? (product.unitOfMeasure as PathValue<T, Path<T>>)
          : ("N/A" as PathValue<T, Path<T>>),
        { shouldDirty: true }
      );
      setValue(
        `lineItems.${index}.productId` as Path<T>,
        product.id as PathValue<T, Path<T>>,
        { shouldDirty: true }
      );
      setSelectedProduct(product);
      setSearch(product.name);
      setShowDropdown(false);
      setFocused(false);
    },
    [index, setValue]
  );

  const handleRemoveProduct = () => {
    setSelectedProduct(null);
    setSearch("");
    setValue(
      `lineItems.${index}.lineItemType` as Path<T>,
      "" as PathValue<T, Path<T>>
    );
    setValue(
      `lineItems.${index}.description` as Path<T>,
      "" as PathValue<T, Path<T>>
    );
    setValue(
      `lineItems.${index}.quantity` as Path<T>,
      "" as PathValue<T, Path<T>>
    );
    setValue(
      `lineItems.${index}.unitOfMeasure` as Path<T>,
      "" as PathValue<T, Path<T>>
    );
    setValue(
      `lineItems.${index}.unitPrice` as Path<T>,
      0 as PathValue<T, Path<T>>
    );
    setValue(
      `lineItems.${index}.productId` as Path<T>,
      "" as PathValue<T, Path<T>>
    );
  };

  const handleBlur = () => {
    setFocused(false);
    setShowDropdown(false);
  };

  return (
    <div>
      <div className={`relative w-full text-sm`}>
        <input
          {...registration}
          type="text"
          value={search}
          onChange={(e) => {
            setShowDropdown(true);
            setSearch(e.target.value);
            setSelectedProduct(null);
          }}
          onFocus={() => {
            setShowDropdown(false);
            setFocused(true);
          }}
          onBlur={() => handleBlur()}
          className={`${className} peer w-full border rounded-lg px-3 pt-5 pb-1.5 focus:outline-none focus:ring-2 focus:ring-mypurple ${
            error && !selectedProduct ? "border-rose-500" : "border-zinc-300"
          }`}
          disabled={disabled}
        />

        <span
          className={`
            absolute left-3 transition-all duration-200 pointer-events-none
            ${
              isFloating
                ? "text-xs top-1 text-mypurple"
                : "text-zinc-400 top-1/2 -translate-y-1/2"
            }
          `}
        >
          Nom de la prestation{" "}
          {required && <span className="text-rose-500">*</span>}
          {/* {required && <span className="text-rose-500">*</span>} */}
        </span>
        {selectedProduct && (
          <span className="absolute right-2 top-3.5">
            <i
              onClick={handleRemoveProduct}
              className="fa-solid fa-x text-xs text-mygrey cursor-pointer"
            />
          </span>
        )}

        {(focused || showDropdown) && data && data.pages.length > 0 && (
          <ul
            ref={dropdownRef}
            className="absolute border mt-1 rounded-lg shadow bg-white w-full z-10 border-zinc-300 max-h-[230px] overflow-scroll"
          >
            <li className="px-2 py-1 font-semibold cursor-pointer border-b border-zinc-200">
              Services
            </li>
            {data.pages[0].data
              .filter((c) => c.productType == "service")
              .map((c) => (
                <li
                  key={c.id}
                  onMouseDown={() => handleSelect(c)}
                  onClick={() => handleSelect(c)}
                  className="p-2 pl-4 hover:bg-gray-100 cursor-pointer border border-zinc-100"
                >
                  <div className="w-full flex items-center justify-between">
                    <div className="flex flex-col">
                      <span>{c.name}</span>
                      <span className="text-xs text-zinc-500">
                        {c.description}
                      </span>
                    </div>
                    <span className="text-mygrey">{c.basePrice} €</span>
                  </div>
                </li>
              ))}
            <li className="px-2 py-1 font-semibold cursor-pointer border border-zinc-200">
              Produits
            </li>
            {data.pages[0].data
              .filter((c) => c.productType == "product")
              .map((c) => (
                <li
                  key={c.id}
                  onMouseDown={() => handleSelect(c)}
                  onClick={() => handleSelect(c)}
                  className="p-2 pl-4 hover:bg-gray-100 cursor-pointer border border-zinc-100"
                >
                  <div className="w-full flex items-start justify-between">
                    <div className="flex flex-col">
                      <span>{c.name}</span>
                      <span className="text-xs text-zinc-500">
                        {c.description}
                      </span>
                    </div>
                    <span className="text-mygrey">{c.basePrice} €</span>
                  </div>
                </li>
              ))}
          </ul>
        )}
        {showDropdown && data && data.pages.length == 0 && (
          <ul className="absolute border mt-1 rounded-lg shadow bg-white w-full z-10 border-zinc-300 max-h-[230px] overflow-scroll">
            <li className="p-2 hover:bg-gray-100 cursor-pointer border border-zinc-100">
              Aucun produit trouvé
            </li>
          </ul>
        )}
      </div>
      {error && !selectedProduct && (
        <span className="text-red-500 text-sm">{error?.message}</span>
      )}
    </div>
  );
};

export default ProductInputScroll;
