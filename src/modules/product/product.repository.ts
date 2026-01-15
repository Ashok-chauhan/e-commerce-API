import {db} from "../../config/database";
import { Product } from "./product.types";

export class ProductRepository {
    async findAll(limit: number, offset: number): Promise<Product[]> {
        const [rows] = await db.query(
            `SELECT * FROM products  LIMIT ? OFFSET ?`, [limit, offset]
        );
       
        return rows as Product[];
    }

    async findBySlug(slug: string): Promise<Product | null> {
        const [rows]: any = await db.query(
            `SELECT * FROM products WHERE slug=?`, [slug]
        );
        return rows.length ? rows[0] : null;
    }

    async getImages(productId: number){
        const [rows] = await db.query(
            `SELECT * FROM product_images WHERE product_id=?`, [productId]
        );
        return rows;
    }

    async getSwatches(productId: number){
        const [rows] = await db.query(
            `SELECT * FROM swatch WHERE product_id=?`, [productId]
        );
        return rows;
    }

    async getDetail(productId: number){
        const [rows] = await db.query(
            `SELECT * FROM product_details WHERE product_id=?`, [productId]
        );
        return rows;
    }
}
