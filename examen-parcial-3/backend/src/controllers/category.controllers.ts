import type { Request, Response } from "express";
import { Category } from "../models/index.ts";

export class CategoryController {
  public async createCategory(req: Request, res: Response) {
    try {
      const name = String(req.body.name).trim();
      const description = String(req.body.description).trim();

      const exists = await Category.findOne({ where: { name } });
      if (exists) {
        return res.status(409).json({ message: "category already exists" });
      }

      const category = await Category.create({ name, description });

      return res.status(201).json({
        id: category.id,
        name: category.name,
        description: category.description,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "internal server error" });
    }
  }

  public async getCategories(req: Request, res: Response) {
    try {
      const page = req.query.page !== undefined ? Number(req.query.page) : 1;
      const limit = req.query.limit !== undefined ? Number(req.query.limit) : 10;
      const offset = (page - 1) * limit;

      const total = await Category.count();
      const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

      const rows = await Category.findAll({
        attributes: ["id", "name", "description"],
        order: [["id", "ASC"]],
        limit,
        offset,
      });

      const categories = rows.map((cat: { id: number; name: string; description: string }) => ({
        id: cat.id,
        name: cat.name,
        description: cat.description,
      }));

      return res.status(200).json({
        categories,
        page,
        limit,
        total,
        totalPages,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "internal server error" });
    }
  }
}