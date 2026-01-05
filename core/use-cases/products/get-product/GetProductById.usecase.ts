
import { ProductRepository } from '@/core/ports/product.repository';
import { Product } from '@/core/domain/entities/product';
import { GetTokenType } from '@/core/ports/customers.repository';

export class GetProductById{
  constructor(private repository: ProductRepository) {}

  async execute(getToken:GetTokenType, productId: string): Promise<Product> {
    const product = await this.repository.getProductById(getToken, productId);
    if (!product) {
        throw new Error("Product not found");
    }
    // product.toPlain();
    return product;
  }
}
