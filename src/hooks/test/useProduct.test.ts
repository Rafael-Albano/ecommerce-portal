import { renderHook, act } from '@testing-library/react-hooks';
import { useProducts } from './useProducts';
import * as productService from '../services/ProductService';
import type { Product } from '../types/Product';

jest.mock('../services/ProductService');

const mockProducts: Product[] = [
  { id: 1, name: 'Café', category: 'Bebidas', price: 10, description: 'Delicioso', pictureUrl: '' },
];

describe('useProducts', () => {
  it('deve buscar todos os produtos ao montar o hook', async () => {
    (productService.getAllProducts as jest.Mock).mockResolvedValue(mockProducts);
    const { result, waitForNextUpdate } = renderHook(() => useProducts());
    await waitForNextUpdate();
    expect(result.current.products).toEqual(mockProducts);
  });

  it('deve deletar produto e atualizar lista', async () => {
    (productService.getAllProducts as jest.Mock).mockResolvedValue(mockProducts);
    (productService.deleteProduct as jest.Mock).mockResolvedValue({});
    const { result, waitForNextUpdate } = renderHook(() => useProducts());
    await waitForNextUpdate();
    await act(async () => result.current.handleDelete(1));
    expect(productService.deleteProduct).toHaveBeenCalledWith(1);
  });

  it('deve atualizar produto e atualizar lista', async () => {
    (productService.getAllProducts as jest.Mock).mockResolvedValue(mockProducts);
    (productService.updateProduct as jest.Mock).mockResolvedValue(mockProducts[0]);
    const { result, waitForNextUpdate } = renderHook(() => useProducts());
    await waitForNextUpdate();
    await act(async () => result.current.handleUpdate(mockProducts[0]));
    expect(productService.updateProduct).toHaveBeenCalledWith(mockProducts[0]);
  });
});
