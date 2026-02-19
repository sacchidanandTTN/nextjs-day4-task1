"use client";

import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";
import { useProducts } from "@/hook/useProducts";

export default function HomePage() {
  const { products, loading, error, createProduct, removeProduct } =
    useProducts();

  return (
    <div style={{ padding: 40 }}>
      <h1>Products</h1>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ProductForm onAdd={createProduct} />
      <ProductList products={products} onDelete={removeProduct} />
    </div>
  );
}
