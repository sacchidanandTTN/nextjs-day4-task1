"use client";
import { useState } from "react";

interface Props {
  onAdd: (product: { title: string; price: number }) => void;
}

export default function ProductForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number>(0);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ title, price });
    setTitle("");
    setPrice(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Product name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      <button type="submit">Add Product</button>
    </form>
  );
}
