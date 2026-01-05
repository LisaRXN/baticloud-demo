import { ProductCategory } from "@/core/domain/entities/productCategory";
import { GetTokenType } from "@/core/ports/customers.repository";
import { ErrorResponse, ProductRepository } from "@/core/ports/product.repository";


export class GetAllProductCategories{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType): Promise<ProductCategory[] | ErrorResponse> {

    const categories = await this.repository.getAllProductCategories(getToken);

    if (!categories) {
        throw new Error("Product not found");
    }
    // product.toPlain();
    return categories;
  }

}
