import { ProductRepository } from "./product.repository";
import { Product } from "./product.types";

export class ProductService {
    constructor(private repo = new ProductRepository()){}
    async listProducts(page =1, limit = 20){
        const offset = (page - 1) * limit;
        return this.repo.findAll(limit, offset);
    }

    async getProductDetail(slug: string){
        const product = await this.repo.findBySlug(slug);
        if(!product){
            throw new Error("Product not found");
        }

        const images = await this.repo.getImages(product.id);
        const swatches = await this.repo.getSwatches(product.id);
        const detail = await this.repo.getDetail(product.id);

        return { ...product, detail, images, swatches };
    }
}