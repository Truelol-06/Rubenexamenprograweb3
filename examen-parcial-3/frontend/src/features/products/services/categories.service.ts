import client from "../../../conf/axios";
import type { CategoryList } from "../types/Category";

export const getCategories = async (page = 1, limit = 5) => {
  const { data } = await client.get<CategoryList>("/categories", {
    params: { page, limit },
  });
  return data;
};