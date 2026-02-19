"use client";

import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";
import { useProducts } from "@/hook/useProducts";

export default function ProductsPage() {
    const { products, loading, error, createProduct, removeProduct } =
        useProducts();

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>Products</h1>
            <ProductForm onAdd={createProduct} />
            <ProductList products={products} onDelete={removeProduct} />
        </div>
    );
}
