import { Product } from "@/types/product";
const BASE_URL = "https://dummyjson.com/products";

export const fetchProducts = async ():Promise<Product[]>=> {
    const res = await fetch(BASE_URL);
    const data = await res.json()
    return data.products;
}

export const addProducts = async(product:Omit<Product,"id">):Promise<Product> =>{
const res = await fetch(BASE_URL+"/add",{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify(product)
})

return res.json();
}


export const deleteProduct = async (id:number):Promise<void> =>{
    await fetch(`BASE_URL/${id}`,{
        method:"DELETE"
    })
}