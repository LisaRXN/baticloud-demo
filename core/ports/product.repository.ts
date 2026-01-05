import { Product } from "../domain/entities/product";
import { ProductCategory } from "../domain/entities/productCategory";
import { GetTokenType, SortDirection } from "./customers.repository";

export interface ResponseProducts {
  data: Product[];
  nextCursor: string | null;
  hasNext: boolean;
  size: number;
}

export interface ErrorResponse {
  message: string;
}

export interface Response {
  message: string;
}

export enum ProductSortField {
  NAME = "NAME",
  SKU = "SKU",
  BASE_PRICE = "BASE_PRICE",
  CREATED_AT = "CREATED_AT"
}

export interface GetProductsParams {
  getToken: GetTokenType;
  cursor?: string | null;
  limit?: number;
  sortBy?: ProductSortField;
  sortDir?: SortDirection;
  status?: string;
  fromDate?: string;
  toDate?: string;
}


export interface ProductRepository {
  
  getProducts(params: GetProductsParams): Promise<ResponseProducts>;

  searchProducts(params:GetProductsParams, search: string ): Promise<ResponseProducts>;

  getProductById(
    getToken: GetTokenType,
    productId: string
  ): Promise<Product | null>;

  createProduct(
    getToken: GetTokenType,
    product: Partial<Product>
  ): Promise<Product | ErrorResponse>;

  updateProduct(
    getToken: GetTokenType,
    product: Partial<Product>
  ): Promise<Product | ErrorResponse>;

  deleteProduct(
    getToken: GetTokenType,
    productId: string,
  ): Promise<Response>;

  createProductCategory(
    getToken: GetTokenType,
    productCategory: Partial<ProductCategory>
  ): Promise<ProductCategory | ErrorResponse>;

  updateProductCategory(
    getToken: GetTokenType,
    productCategory: Partial<ProductCategory>
  ): Promise<ProductCategory | ErrorResponse>;

  getAllProductCategories(
    getToken: GetTokenType
  ): Promise<ProductCategory[] | ErrorResponse>;
}
