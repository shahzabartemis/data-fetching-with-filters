import { useState, useEffect } from "react";
import { api } from "../api/client";
import { endpoints } from "../api/endpoints";
import { DEFAULT_PAGE_SIZE } from "../constants";

export function useProducts(filters, options = {}) {
  const { enabled = true } = options;
  const { categoryId, status, colorId, search, page } = filters;
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    const params = { page, limit: DEFAULT_PAGE_SIZE };
    if (categoryId) params.categoryId = categoryId;
    if (status) params.status = status;
    if (colorId) params.colorId = colorId;
    if (search?.trim()) params.search = search.trim();

    api
      .get(endpoints.products(params))
      .then((json) => {
        if (!cancelled) {
          setData(json.data);
          setPagination({
            total: json.total,
            page: json.page,
            totalPages: json.totalPages,
          });
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [enabled, categoryId, status, colorId, search, page]);

  return { data, pagination, loading, error };
}
