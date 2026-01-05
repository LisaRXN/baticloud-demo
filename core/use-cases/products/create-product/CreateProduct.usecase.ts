import { Product } from "@/core/domain/entities/product";
import { GetTokenType } from "@/core/ports/customers.repository";
import { ErrorResponse, ProductRepository } from "@/core/ports/product.repository";


export class CreateProduct{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType, product: Partial<Product>): Promise<Product | ErrorResponse> {

    const newProduct = await this.repository.createProduct(getToken, product);

    if (!newProduct) {
        throw new Error("Product not found");
    }
    // product.toPlain();
    return newProduct;
  }

}
