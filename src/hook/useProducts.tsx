"use client";

import { useReducer, useEffect } from "react";
import { Product } from "@/types/product";
import * as productService from "@/services/productService";

interface State {
  products: Product[];
  loading: boolean;
  error: string | null;
}

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Product[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

const initialState: State = {
  products: [],
  loading: false,
  error: null,
};

const productReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };

    case "FETCH_SUCCESS":
      return { ...state, loading: false, products: action.payload };

    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "ADD_PRODUCT":
      return { ...state, products: [action.payload, ...state.products] };

    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
      };

    default:
      return state;
  }
};

export const useProducts = () => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const loadProducts = async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const data = await productService.fetchProducts();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: "Failed to fetch products" });
    }
  };

  const createProduct = async (product: Omit<Product, "id">) => {
    const newProduct = await productService.addProducts(product);
    dispatch({ type: "ADD_PRODUCT", payload: newProduct });
  };

  const removeProduct = async (id: number) => {
    await productService.deleteProduct(id);
    dispatch({ type: "DELETE_PRODUCT", payload: id });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return {
    ...state,
    createProduct,
    removeProduct,
  };
};
