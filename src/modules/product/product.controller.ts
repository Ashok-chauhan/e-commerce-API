import { Product } from './product.types';
import { Request, Response, NextFunction } from "express";
import { ProductService } from "./product.service";

const service = new ProductService();

export class ProductController {
    static async list(req: Request, res:Response, next: NextFunction){
        try{
            const page = Number(req.query.page || 1);
            const limit = Number(req.query.limit || 20);

            const products = await service.listProducts(page, limit);

            res.json({
                success: true,
                data: products,
            });
        }catch(err){
            next(err);
        }
    }

    static async detail(req: Request, res: Response, next: NextFunction){
        try{
            const product = await service.getProductDetail(req.params.slug);
            res.json({
                success: true,
                data: product,
            });

        }catch (err){
            next(err);
        }
    }
}