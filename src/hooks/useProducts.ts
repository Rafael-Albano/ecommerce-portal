// src/hooks/useProducts.ts
import { useState, useEffect } from 'react';
import type { Product } from '../types/Product';
import { getProductById, getAllProducts, deleteProduct, updateProduct } from '../services/ProductService';


export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // Busca produtos: todos ou por id
  const fetchProducts = async (id?: number) => {
    setLoading(true);
    try {
      if (id !== undefined && !isNaN(id)) {
        const product = await getProductById(id);
        setProducts(product ? [product] : []);
      } else {
        const all = await getAllProducts();
        setProducts(all);
      }
    } finally {
      setLoading(false);
    }
  };

  // Deletar produto e atualizar lista
  const handleDelete = async (id: number) => {
    await deleteProduct(id);
    await fetchProducts();
  };

  // Atualizar produto e atualizar lista
  const handleUpdate = async (product: Product) => {
    await updateProduct(product);
    await fetchProducts();
  };

  // Carrega todos os produtos ao montar o hook
  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, fetchProducts, handleDelete, handleUpdate };
};
