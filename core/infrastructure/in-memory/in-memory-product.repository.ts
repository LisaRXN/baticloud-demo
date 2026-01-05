import {
  ProductRepository,
  ResponseProducts,
  GetProductsParams,
  ErrorResponse,
  ProductSortField,
} from "@/core/ports/product.repository";
import { Product } from "@/core/domain/entities/product";
import { ProductCategory } from "@/core/domain/entities/productCategory";
import { GetTokenType, SortDirection } from "@/core/ports/customers.repository";
import { v4 as uuidv4 } from "uuid";
import { ProductsMock } from "@/data/products.mock";
import { ProductCategoriesMock } from "@/data/productCategories.mock";

export class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [];
  private categories: ProductCategory[] = [];

  constructor(
    initalProducts: Product[] = ProductsMock,
    initalCategories: ProductCategory[] = ProductCategoriesMock
  ) {
    this.products = [...initalProducts];
    this.categories = [...initalCategories];
  }

  // ---------- Utils ----------
  private sortProducts(
    products: Product[],
    sortBy: ProductSortField,
    sortDir: SortDirection
  ) {
    return [...products].sort((a, b) => {
      const dir = sortDir === SortDirection.ASC ? 1 : -1;

      switch (sortBy) {
        case ProductSortField.NAME:
          return a.name.localeCompare(b.name) * dir;
        case ProductSortField.SKU:
          return a.sku.localeCompare(b.sku) * dir;
        case ProductSortField.BASE_PRICE:
          return ((a.basePrice ?? 0) - (b.basePrice ?? 0)) * dir;
        case ProductSortField.CREATED_AT:
        default:
          return (
            (new Date(a.createdAt ?? 0).getTime() -
              new Date(b.createdAt ?? 0).getTime()) *
            dir
          );
      }
    });
  }

  private paginate(
    products: Product[],
    cursor: string | null,
    limit: number
  ): ResponseProducts {
    const startIndex = cursor
      ? products.findIndex((p) => p.id === cursor) + 1
      : 0;

    const data = products.slice(startIndex, startIndex + limit);
    const nextCursor = data.length ? data[data.length - 1].id : null;

    return {
      data,
      nextCursor,
      hasNext: startIndex + limit < products.length,
      size: data.length,
    };
  }

  // ---------- Products ----------
  async getProducts(params: GetProductsParams): Promise<ResponseProducts> {
    const {
      getToken,
      cursor = null,
      limit = 20,
      sortBy = ProductSortField.CREATED_AT,
      sortDir = SortDirection.DESC,
    } = params;

    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const sorted = this.sortProducts(this.products, sortBy, sortDir);
    return this.paginate(sorted, cursor, limit);
  }

  async searchProducts(
    params: GetProductsParams,
    search: string
  ): Promise<ResponseProducts> {
    const {
      getToken,
      cursor = null,
      limit = 20,
      sortBy = ProductSortField.CREATED_AT,
      sortDir = SortDirection.DESC,
    } = params;

    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const filtered = this.products.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase())
    );

    const sorted = this.sortProducts(
      filtered,
      sortBy ?? ProductSortField.CREATED_AT,
      sortDir ?? SortDirection.DESC
    );

    return this.paginate(sorted, cursor ?? null, limit ?? 20);
  }

  async getProductById(
    getToken: GetTokenType,
    productId: string
  ): Promise<Product | null> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    return this.products.find((p) => p.id === productId) ?? null;
  }

  async createProduct(getToken: GetTokenType, product: Partial<Product>) {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const newProduct: Product = {
      ...product,
      id: uuidv4(),
      sku: product.sku ?? `SKU-${uuidv4()}`,
      createdAt: new Date().toISOString(),
    } as Product;

    this.products.unshift(newProduct);
    return newProduct;
  }

  async updateProduct(getToken: GetTokenType, product: Partial<Product>) {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const index = this.products.findIndex((p) => p.id === product.id);
    if (index === -1) return { message: "Product not found" } as ErrorResponse;

    this.products[index] = {
      ...this.products[index],
      ...product,
      updatedAt: new Date().toISOString(),
    };

    return this.products[index];
  }

  async deleteProduct(getToken: GetTokenType, productId: string) {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    this.products = this.products.filter((p) => p.id !== productId);
    return { message: "Product deleted" };
  }

  // ---------- Categories ----------
  async createProductCategory(
    getToken: GetTokenType,
    category: Partial<ProductCategory>
  ) {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    const newCategory: ProductCategory = {
      ...category,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    } as ProductCategory;

    this.categories.push(newCategory);
    return newCategory;
  }

  async updateProductCategory(
    getToken: GetTokenType,
    category: Partial<ProductCategory>
  ) {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    const index = this.categories.findIndex((c) => c.id === category.id);
    if (index === -1) return { message: "Category not found" } as ErrorResponse;

    this.categories[index] = {
      ...this.categories[index],
      ...category,
      updatedAt: new Date().toISOString(),
    };

    return this.categories[index];
  }

  async getAllProductCategories(
    getToken: GetTokenType
  ): Promise<ProductCategory[]> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }
    return this.categories;
  }
}
