import { GetTokenType } from "@/core/ports/customers.repository";
import { ProductRepository, Response } from "@/core/ports/product.repository";


export class DeleteProduct{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType, productId: string): Promise<Response> {

    const response = await this.repository.deleteProduct(getToken, productId);

    if (!response) {
        throw new Error("Error deleting product");
    }
    // product.toPlain();
    return response;
  }

}
