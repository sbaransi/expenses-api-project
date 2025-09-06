import React, { useEffect, useState } from "react";
import { getExpenseCategories } from "@/services/categories.api";
import { TextField, MenuItem } from "@mui/material";

export default function CategoriesDropdown({ value, onChange }: { value: string, onChange: (e: any) => void }) {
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

  return (
    <TextField
      select
      label="Category"
      name="category"
      value={value}
      onChange={onChange}
      fullWidth
      margin="normal"
      disabled={loading}
      variant="outlined"
      size="small"
      sx={{
        minWidth: 220,
        "& .MuiOutlinedInput-root": {
          minHeight: 44,
          fontSize: 16,
          paddingLeft: 1,
          "& fieldset": {
            borderColor: "#1976d2",
          },
          "&:hover fieldset": {
            borderColor: "#1976d2",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#1976d2",
          },
        },
        "& .MuiInputLabel-root": {
          fontWeight: 500,
          fontSize: 16,
          color: "#fff", // Make label visible on dark background
        },
      }}
    >
      <MenuItem value="">All Categories</MenuItem>
      {categories.map(cat => (
        <MenuItem key={cat} value={cat} sx={{ fontSize: 16 }}>
          {cat}
        </MenuItem>
      ))}
    </TextField>
  );
}