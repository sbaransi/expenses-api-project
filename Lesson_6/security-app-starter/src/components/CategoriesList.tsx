import React, { useEffect, useState } from "react";
import { getExpenseCategories } from "@/services/categories.api";

export default function CategoriesDropdown({ onSelect }: { onSelect: (cat: string) => void }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExpenseCategories()
      .then(data => {
        setCategories(data.map((row: { category: string }) => row.category));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading categories...</div>;

  return (
    <select onChange={e => onSelect(e.target.value)}>
      <option value="">All Categories</option>
      {categories.map(cat => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  );
}