import { Router  } from "express";
import { ProductController } from "./product.controller";

const router = Router();

router.get("/", ProductController.list);
router.get("/:slug", ProductController.detail);
//router.post("/", ProductController.create);

export default router;