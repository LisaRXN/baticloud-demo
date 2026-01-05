import { Product } from "@/core/domain/entities/product";
import { ProductCategory } from "@/core/domain/entities/productCategory";
import { GetTokenType } from "@/core/ports/customers.repository";
import { ErrorResponse, ProductRepository } from "@/core/ports/product.repository";


export class CreateProductCategory{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType, credential: Partial<Product>): Promise<ProductCategory | ErrorResponse> {

    const newProductCategory = await this.repository.createProductCategory(getToken, credential);

    if (!newProductCategory) {
        throw new Error("Product not found");
    }
    // product.toPlain();
    return newProductCategory;
  }

}
