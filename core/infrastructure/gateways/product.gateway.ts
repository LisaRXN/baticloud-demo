import { GetTokenType } from "@/core/ports/customers.repository";
import { Product } from "@/core/domain/entities/product";
import { ProductCategory } from "@/core/domain/entities/productCategory";
import { CreateProduct } from "@/core/use-cases/products/create-product/CreateProduct.usecase";
import { UpdateProduct } from "@/core/use-cases/products/update-product/UpdateProduct.usecase";
import { GetProductById } from "@/core/use-cases/products/get-product/GetProductById.usecase";
import { GetProducts } from "@/core/use-cases/products/get-products/GetProducts.usecase";
import { GetAllProductCategories } from "@/core/use-cases/products/get-categories/GetAllProductCategories.usecase";
import { CreateProductCategory } from "@/core/use-cases/products/create-category/CreateProductCategory.usecase";
import { DeleteProduct } from "@/core/use-cases/products/delete-product/DeleteProduct.usecase";
import { SearchProducts } from "@/core/use-cases/products/search-product/SearchProducts.usecase";
import { GetProductsParams } from "@/core/ports/product.repository";
import { InMemoryProductRepository } from "../in-memory/in-memory-product.repository";

// const repository = new HttpProductRepository();
const repository = new InMemoryProductRepository();

export async function getProductsFn(params: GetProductsParams, search: string) {
  if (search !== "") {
    const usecase = new SearchProducts(repository);
    return usecase.execute(params, search);
  }
  const usecase = new GetProducts(repository);
  return await usecase.execute(params);
}

export async function createProductFn(
  getToken: GetTokenType,
  product: Partial<Product>
) {
  const usecase = new CreateProduct(repository);
  return await usecase.execute(getToken, product);
}

export async function updateProductFn(
  getToken: GetTokenType,
  product: Partial<Product>
) {
  const usecase = new UpdateProduct(repository);
  return await usecase.execute(getToken, product);
}

export async function getProductByIdFn(
  getToken: GetTokenType,
  productId: string
) {
  const usecase = new GetProductById(repository);
  return await usecase.execute(getToken, productId);
}


export async function deleteProductFn(
  getToken: GetTokenType,
  productId: string
) {
  const usecase = new DeleteProduct(repository);
  return await usecase.execute(getToken, productId);
}

export async function createProductCategoryFn(
  getToken: GetTokenType,
  credential: Partial<ProductCategory>
) {
  const usecase = new CreateProductCategory(repository);
  return await usecase.execute(getToken, credential);
}

export async function updateProductCategoryFn(
  getToken: GetTokenType,
  credential: Partial<ProductCategory>
) {
  const usecase = new UpdateProduct(repository);
  return await usecase.execute(getToken, credential);
}

export async function getAllProductCategoriesFn(getToken: GetTokenType) {
  const usecase = new GetAllProductCategories(repository);
  return await usecase.execute(getToken);
}
