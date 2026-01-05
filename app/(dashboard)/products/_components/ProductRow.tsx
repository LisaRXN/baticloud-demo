import { Product } from "@/core/domain/entities/product";

interface ProductRowProps {
  index: number;
  product: Product;
  onClick: () => void;
}

const ProductRow = ({
  index,
  product,
  onClick,
}: ProductRowProps) => {

  return (
    <>
      <tr
        onClick={onClick}
        className={`${
          index % 2 === 0 ? "bg-zinc-100" : ""
        } border-b border-zinc-300 hover:bg-zinc-200 transition-colors duration-200 my-auto cursor-pointer`}
      >
        <td className="px-2 py-3 text-sm font-semibold ">{product.name}</td>
        <td className="hidden px-2  lg:table-cell  py-3 text-sm font-semibold">
          {product.description}
        </td>
        <td className="hidden px-2  lg:table-cell py-3 text-sm font-semibold text-zinc-500">
          {product.categoryName}
        </td>
      </tr>
    </>
  );
};

export default ProductRow;
