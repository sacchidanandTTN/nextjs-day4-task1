"use client";

import { useReducer, useEffect } from "react";
import { Product } from "@/types/product";
import * as productService from "@/services/productService";
import { useLoader } from "@/context/LoaderContext";

interface State {
  products: Product[];
 
  error: string | null;
}

type Action =

  | { type: "FETCH_SUCCESS"; payload: Product[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

const initialState: State = {
  products: [],

  error: null,
};

const productReducer = (state: State, action: Action): State => {
  switch (action.type) {
  
    case "FETCH_SUCCESS":
      return { ...state, products: action.payload };

    case "FETCH_ERROR":
      return { ...state,error: action.payload };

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
  const {showLoader,hideLoader} = useLoader();

  const loadProducts = async () => {
    showLoader()
    try {
      const data = await productService.fetchProducts();
      dispatch({ type: "FETCH_SUCCESS", payload: data });
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: "Failed to fetch products" });
    }finally{
      hideLoader();
    }
  };

  const createProduct = async (product: Omit<Product, "id">) => {
    showLoader()
    try{
      const newProduct = await productService.addProducts(product);
      dispatch({ type: "ADD_PRODUCT", payload: newProduct });
    }
    finally{
      hideLoader()
    }
  };

  const removeProduct = async (id: number) => {
    showLoader()

    try{
      await productService.deleteProduct(id);
      dispatch({ type: "DELETE_PRODUCT", payload: id });

    }finally{
      hideLoader()
    }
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
