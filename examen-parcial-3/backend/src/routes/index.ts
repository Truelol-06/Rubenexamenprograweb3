import { Router } from "express";
import { AuthRoutes } from "./auth.router.ts";
import { ProductRoutes } from "./products.routes.ts";
import { UserRoutes } from "./user.routes.ts";
import { CategoryRoutes } from "./category.routes.ts";

export class AppRoutes {
  static get routes(): Router {
    const router = Router();

    router.use("/v1/auth", AuthRoutes.router);
    router.use("/v1/products", ProductRoutes.router);
    router.use("/v1/users", UserRoutes.router);
    router.use("/v1/categories", CategoryRoutes.router);

    return router;
  }
}