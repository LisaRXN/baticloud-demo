"use client";

import { useEffect, useRef, useState } from "react";
import ProductRow from "./_components/ProductRow";
import IconColorButton from "@/components/button/IconColorButton";
import NewProductModal from "./_components/NewProductModal";
import { useTokenProvider } from "@/components/providers/token-provider";
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import Spinner from "@/components/Spinner";
import { Product } from "@/core/domain/entities/product";
import SearchBar from "@/components/filter/SearchBar";
import EditProductModal from "./_components/EditProductModal";
import { getProductsFn } from "@/core/infrastructure/gateways/product.gateway";
import { ProductSortField } from "@/core/ports/product.repository";
import { SortDirection } from "@/core/ports/quote.repository";
import SortableHeader from "@/components/table/sortable-header";

const ProductsPage = () => {
  const { getToken } = useTokenProvider();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortField, setSortField] = useState<ProductSortField | null>(
    ProductSortField.CREATED_AT
  );
  const [sortDir, setSortDir] = useState<SortDirection | null>(
    SortDirection.DESC
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const [newProductModalOpen, setNewProductModalOpen] =
    useState<boolean>(false);
  const [editProductModalOpen, setEditProductModalOpen] =
    useState<boolean>(false);
  const [productId, setProductId] = useState<string>("");

  useEffect(() => {
    if (newProductModalOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [newProductModalOpen]);

  useEffect(() => {
    if (editProductModalOpen) {
      editDialogRef.current?.showModal();
    } else {
      editDialogRef.current?.close();
    }
  }, [editProductModalOpen]);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);


  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ["products", sortField, sortDir, debouncedSearch],
    queryFn: ({ pageParam }: { pageParam?: string | null }) =>
      getProductsFn(
        {
          getToken,
          cursor: pageParam || undefined,
          sortBy: sortField || ProductSortField.CREATED_AT,
          sortDir: sortDir || SortDirection.DESC,
        },
        debouncedSearch
      ),
    getNextPageParam: (lastPage) => {
      if (!lastPage.nextCursor || lastPage.data.length === 0) return undefined;
      return lastPage.nextCursor;
    },
    initialPageParam: null,
    placeholderData: keepPreviousData,
  });

  const handleOpenEditModal = (productId: string) => {
    setProductId(productId);
    setEditProductModalOpen(true);
  };

  const handleSort = (field: ProductSortField, direction: SortDirection | null) => {
    if (direction === null) {
      setSortField(ProductSortField.CREATED_AT);
      setSortDir(SortDirection.DESC);
    } else {
      setSortField(field);
      setSortDir(direction);
    }
  };

  if (isLoading) {
    return <Spinner text="Chargement..." className="pt-20" />;
  }

  if (error) return <p>Erreur : {(error as Error).message}</p>;

  return (
    <div className="p-5 flex flex-col gap-5 items-start justify-start min-h-screen">
      <h1 className="text-[22px] font-semibold mb-2 font-jakarta">
        Prestations
      </h1>
      <p className="mb-2 font-jakarta">
        Ajoutez et mettez à jour vos prestations pour rester organisé lors de la
        création de devis, de tâches et de factures.
      </p>
      <div className="flex flex-col lg:flex-row items-start lg:items-center lg:justify-start gap-4 w-full">
        <div className="flex flex-col md:flex-row gap-2 md:items-center justify-between w-full">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Rechercher..."
          />
          <IconColorButton
            name="Nouvelle prestation"
            variant="default"
            icon="fa-plus"
            onClick={() => setNewProductModalOpen(true)}
          />
        </div>

        {/* Sorting value */}
        {/* <div className="border border-zinc-300 rounded-lg flex items-center gap-2 px-3 h-[45px]">
          <i className="fa-solid fa-sliders" />
          <select
            value={sortingValue}
            onChange={(e) => setSortingValue(e.target.value)}
            className="custom-select text-sm border-none focus:outline-none focus:none focus:none"
          >
            <option value="recent">Les plus récents</option>
            <option value="order">Ordre alphabétique</option>
          </select>
        </div> */}
      </div>
      <div className="rounded-xl p-5 border border-zinc-300 w-full pb-8 overflow-x-auto">
        <table className="w-full table-fixed">
          <thead className="">
            <tr className="">
              <SortableHeader
                label="Nom"
                sortField={ProductSortField.NAME}
                currentSortField={sortField}
                currentSortDir={sortDir}
                onSort={handleSort}
                className="lg:table-cell text-left p-5  text-[16px] font-bold lg:w-[35%]"
              />
              <th className="hidden px-2  lg:table-cell  text-left py-2 text-[16px] font-bold lg:w-[35%]">
                Description
              </th>
              <th className="hidden px-2  lg:table-cell text-left py-2 text-[16px] font-bold lg:w-[30%]">
                Catégorie
              </th>
            </tr>
          </thead>
          <tbody className="">
            {data?.pages[0].data.length ? (
              data?.pages.map((page, pageIndex) =>
                page.data.map((product: Product, index: number) => (
                  <ProductRow
                    key={`${pageIndex}-${index}`}
                    index={index}
                    product={product}
                    onClick={() => handleOpenEditModal(product.id)}
                  />
                ))
              )
            ) : (
              <tr>
                <td className="p-2">Aucune prestation trouvée...</td>
              </tr>
            )}

            {isFetchingNextPage && (
              <tr>
                <td colSpan={6} className="text-center py-4">
                  <i className="fa-solid fa-spinner fa-spin" />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-center gap-2 w-full">
        {hasNextPage && (
          <div className="flex justify-center">
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="px-4 py-2 bg-mypurple text-white rounded-lg"
            >
              {isFetchingNextPage ? "Chargement..." : "Voir plus de services"}
            </button>
          </div>
        )}
      </div>

      {editProductModalOpen && (
        <EditProductModal
          productId={productId}
          dialogRef={editDialogRef}
          handleCloseModal={() => setEditProductModalOpen(false)}
        />
      )}

      {newProductModalOpen && (
        <NewProductModal
          dialogRef={dialogRef}
          handleCloseModal={() => setNewProductModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ProductsPage;
