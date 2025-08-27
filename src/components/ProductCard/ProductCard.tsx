// src/components/ProductCard/ProductCard.tsx
import React, { useState } from 'react';
import type { Product } from '../../types/Product';
import { Modal } from '../Modal/Modal';

interface ProductCardProps {
  product: Product;
  onDelete?: (id: number) => void;
  onUpdate?: (product: Product) => void;
  isUploadMode?: boolean;
  onSelect?: (product: Product, checked: boolean) => void;
  selectedProducts?: Product[];
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onDelete,
  onUpdate,
  isUploadMode,
  onSelect,
  selectedProducts = [],
}) => {
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(product);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = () => {
    if (onUpdate) onUpdate(form);
    setEditMode(false);
  };

  const handleChange = (field: keyof Product, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const isChecked = selectedProducts.some(p => p.id === product.id);

  return (
    <div className="border p-4 rounded shadow">
      {editMode ? (
        <>
          <input
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            className="border p-1 w-full mb-1"
          />
          <input
            value={form.category}
            onChange={e => handleChange('category', e.target.value)}
            className="border p-1 w-full mb-1"
          />
          <input
            type="number"
            value={form.price}
            onChange={e => handleChange('price', Number(e.target.value))}
            className="border p-1 w-full mb-1"
          />
          <textarea
            value={form.description}
            onChange={e => handleChange('description', e.target.value)}
            className="border p-1 w-full mb-1"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-2 rounded"
            >
              Salvar
            </button>
            <button
              onClick={() => setEditMode(false)}
              className="bg-gray-500 text-white px-2 rounded"
            >
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <>
          <h2>{product.name}</h2>
          <p>{product.category}</p>
          <p>R$ {product.price}</p>
          <p>{product.description}</p>

          {isUploadMode && onSelect ? (
            <input
              type="checkbox"
              checked={isChecked}
              onChange={e => onSelect(product, e.target.checked)}
            />
          ) : (
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setEditMode(true)}
                className="bg-yellow-400 px-2 rounded"
              >
                Editar
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="bg-red-500 text-white px-2 rounded"
              >
                Excluir
              </button>
            </div>
          )}
        </>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <p>Você quer mesmo excluir este produto?</p>
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => onDelete?.(product.id) && setModalOpen(false)}
            className="bg-red-500 text-white px-2 rounded"
          >
            Sim
          </button>
          <button
            onClick={() => setModalOpen(false)}
            className="bg-gray-500 text-white px-2 rounded"
          >
            Não
          </button>
        </div>
      </Modal>
    </div>
  );
};
