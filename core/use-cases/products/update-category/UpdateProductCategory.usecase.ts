import { ProductCategory } from "@/core/domain/entities/productCategory";
import { GetTokenType } from "@/core/ports/customers.repository";
import { ErrorResponse, ProductRepository } from "@/core/ports/product.repository";


export class UpdateProductCategory{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType, credential: Partial<ProductCategory>): Promise<ProductCategory | ErrorResponse> {

    const updated = await this.repository.updateProductCategory(getToken, credential);

    if (!updated) {
        throw new Error("Category not found");
    }
    // product.toPlain();
    return updated;
  }
}
