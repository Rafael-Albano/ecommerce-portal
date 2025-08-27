import React from 'react';
import { mount } from 'enzyme';
import { ProductUploadPage } from './ProductUploadPage';
import * as productService from '../services/ProductService';
import type { Product } from '../types/Product';

jest.mock('../services/ProductService');

const mockProducts: Product[] = [
  { id: 1, name: 'Café', category: 'Bebidas', price: 10, description: 'Delicioso', pictureUrl: '' },
];

describe('ProductUploadPage', () => {
  it('deve carregar produtos do CSV e selecionar', async () => {
    const wrapper = mount(<ProductUploadPage />);

    // Mock do parseCSV simulando leitura do arquivo
    const file = new File(['id,name,category,price,description,pictureUrl\n1,Café,Bebidas,10,Delicioso,'], 'produtos.csv', { type: 'text/csv' });
    const input = wrapper.find('input[type="file"]');
    
    await input.simulate('change', { target: { files: [file] } });
    wrapper.update();

    expect(wrapper.find('ProductCard')).toHaveLength(1);
  });

  it('deve chamar createProducts ao enviar', async () => {
    (productService.createProducts as jest.Mock).mockResolvedValue(mockProducts);
    const wrapper = mount(<ProductUploadPage />);
    
    wrapper.setState({ products: mockProducts, selectedProducts: mockProducts });
    await wrapper.find('button').at(0).simulate('click');
    expect(productService.createProducts).toHaveBeenCalledWith(mockProducts);
  });

  it('deve desabilitar botão de enviar se nenhum produto selecionado', () => {
    const wrapper = mount(<ProductUploadPage />);
    expect(wrapper.find('button').at(0).prop('disabled')).toBe(true);
  });
});
