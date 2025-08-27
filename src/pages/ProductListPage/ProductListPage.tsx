// src/pages/ProductListPage.tsx

import { useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import { ProductCard } from "../../components/ProductCard/ProductCard";


export const ProductListPage = () => {
  const { products, loading, fetchProducts, handleDelete, handleUpdate } = useProducts();
  const [searchCode, setSearchCode] = useState('');

  const handleSearch = () => {
    const id = Number(searchCode);
    if (!isNaN(id)) fetchProducts(id);
    else fetchProducts(); // busca todos se input vazio
  };

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Código"
          value={searchCode}
          onChange={e => setSearchCode(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Buscar
        </button>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : products.length === 0 ? (
        <p>Não existem produtos cadastrados</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
};
