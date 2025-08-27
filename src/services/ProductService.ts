// src/services/productService.ts
import axios from '../api/axiosconfig';
import type { Product } from '../types/Product';

const BASE_URL = '/product';

export const getAllProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get(BASE_URL);
  return data;
};

export const getProductById = async (id: number): Promise<Product | null> => {
  try {
    const { data } = await axios.get(`${BASE_URL}/${id}`);
    return data;
  } catch {
    return null;
  }
};

export const createProducts = async (products: Product[]) => {
  return Promise.all(products.map(p => axios.post(BASE_URL, p)));
};

export const updateProduct = async (product: Product) => {
  return axios.put(`${BASE_URL}/${product.id}`, product);
};

export const deleteProduct = async (id: number) => {
  return axios.delete(`${BASE_URL}/${id}`);
};
