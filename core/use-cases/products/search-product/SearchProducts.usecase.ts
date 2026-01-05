import { GetProductsParams, ProductRepository, ResponseProducts } from "@/core/ports/product.repository";

export class SearchProducts {
  constructor(private repository: ProductRepository) {}

  async execute(params: GetProductsParams, search: string): Promise<ResponseProducts> {
    const response = await this.repository.searchProducts(params, search);
    return response;
  }
}
