import type { Product } from '../types/Product';

export const parseCSV = async (file: File): Promise<Product[]> => {
  const text = await file.text();
  const lines = text.split('\n').filter(line => line.trim() !== '');
  const headers = lines.shift()?.split(',').map(h => h.trim()) || [];

  return lines.map((line, idx) => {
    const values = line.split(',');
    const product: any = { id: idx + 1 }; // ID temporário
    headers.forEach((h, i) => product[h] = values[i].trim());
    product.price = Number(product.price);
    return product as Product;
  });
};
