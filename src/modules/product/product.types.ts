export interface Product{
    id: number;
    name:string;
    slug:string;
    description:string;
    price:number;
    image:string;
    category_id:number;
    created_at:string;
    discount_percent:number;
    meta_title:string;
}

export interface ProductImage {
    id: number;
    product_id:number;
    image_path:string;
}

export interface ProductSwatch {
    id: number;
    product_id:number;
    product_image:string;
    picture: string;
    name: string;
}