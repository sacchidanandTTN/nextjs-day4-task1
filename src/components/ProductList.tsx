"use client";

import { Product } from "@/types/product";

interface Props {
    products: Product[];
    onDelete: (id: number) => void;
}
export default function ProductList({ products, onDelete }: Props) {
    return (
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.title} - ${product.price}
                    <button onClick={() => onDelete(product.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
}
