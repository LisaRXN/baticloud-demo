import { GetProductsParams, ProductRepository, ResponseProducts } from "@/core/ports/product.repository";


export class GetProducts {
  constructor(private repository: ProductRepository) {}

  async execute(params: GetProductsParams): Promise<ResponseProducts> {
    const data = await this.repository.getProducts(params);
    return data;
    
  }
}
