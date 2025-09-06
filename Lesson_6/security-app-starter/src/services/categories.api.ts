import { mainAxios } from "./main-axios";

export async function getExpenseCategories() {
  const res = await mainAxios.get("/expenses/categories");
  return res.data.data; // array of { category: string }
}