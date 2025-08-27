// src/pages/ProductUploadPage.tsx
import React, { useState } from 'react';
import type { Product } from '../../types/Product';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { createProducts } from '../../services/ProductService';
import { parseCSV } from '../../utils/csvParser';


export const ProductUploadPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      alert('Extensão de arquivo inválida');
      setFileName(null);
      setProducts([]);
      setSelectedProducts([]);
      return;
    }

    setFileName(file.name);
    const parsedProducts = await parseCSV(file);
    setProducts(parsedProducts);
    setSelectedProducts([]);
  };

  const handleSelect = (product: Product, checked: boolean) => {
    setSelectedProducts(prev =>
      checked ? [...prev, product] : prev.filter(p => p.id !== product.id)
    );
  };

  const handleSubmit = async () => {
    if (selectedProducts.length === 0) return;

    try {
      await createProducts(selectedProducts);
      alert('Produtos enviados com sucesso!');
      setProducts([]);
      setSelectedProducts([]);
      setFileName(null);
    } catch (err) {
      alert('Erro ao enviar produtos!');
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <input type="file" accept=".csv" onChange={handleFileChange} />
        <button
          disabled={selectedProducts.length === 0}
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Enviar
        </button>
      </div>

      {products.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isUploadMode
              onSelect={handleSelect}
              selectedProducts={selectedProducts}
            />
          ))}
        </div>
      )}
    </div>
  );
};
