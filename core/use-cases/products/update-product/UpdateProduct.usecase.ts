import { Product } from "@/core/domain/entities/product";
import { GetTokenType } from "@/core/ports/customers.repository";
import { ErrorResponse, ProductRepository } from "@/core/ports/product.repository";


export class UpdateProduct{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType, product: Partial<Product>): Promise<Product | ErrorResponse> {

    const updatedProduct = await this.repository.updateProduct(getToken, product);

    if (!updatedProduct) {
        throw new Error("Product not found");
    }
    // product.toPlain();
    return updatedProduct;
  }
}
