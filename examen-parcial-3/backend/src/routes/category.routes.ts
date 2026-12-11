import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.ts";
import { validate } from "../middlewares/validateData.ts";
import {
  createCategoryValidator,
  getCategoriesValidator,
} from "../validators/category.ts";

export class CategoryRoutes {
  static get router(): Router {
    const router = Router();
    const categoryController = new CategoryController();

    router.get(
      "/",
      getCategoriesValidator,
      validate,
      categoryController.getCategories,
    );

    router.post(
      "/",
      createCategoryValidator,
      validate,
      categoryController.createCategory,
    );

    return router;
  }
}