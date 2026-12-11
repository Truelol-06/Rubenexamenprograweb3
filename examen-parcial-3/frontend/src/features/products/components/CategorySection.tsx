import { useEffect, useState } from "react";
import { getCategories } from "../services/categories.service";
import type { Category } from "../types/Category";

export const CategorySection = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
    getCategories(page, 5)
      .then((res) => {
        setCategories(res.categories);
        setTotalPages(res.totalPages);
      })
      .catch(() => setError(true));
  }, [page]);

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-2">Categorías</h2>

      {error && <p className="text-red-500">Error al cargar categorías</p>}

      {!error && categories.length === 0 && (
        <p>No hay categorías disponibles</p>
      )}

      {!error && categories.length > 0 && (
        <>
          <div className="flex flex-row gap-4 overflow-x-auto">
            {categories.map((cat) => (
              <div key={cat.id} className="border p-3 rounded min-w-[200px]">
                <h3 className="font-bold">{cat.name}</h3>
                <p>{cat.description}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-3 items-center">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-2 py-1 bg-sky-400 disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              {page} / {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-2 py-1 bg-sky-400 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
};