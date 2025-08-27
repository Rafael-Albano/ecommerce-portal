// src/pages/__tests__/ProductListPage.test.tsx
import React from 'react';
import { shallow, mount } from 'enzyme';
import { ProductListPage } from '../ProductListPage';
import { useProducts } from '../../hooks/useProducts';
import { ProductCard } from '../../components/ProductCard/ProductCard';

// Mock do hook useProducts
jest.mock('../../hooks/useProducts');

const mockFetchProducts = jest.fn();
const mockHandleDelete = jest.fn();
const mockHandleUpdate = jest.fn();

describe('ProductListPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useProducts as jest.Mock).mockReturnValue({
      products: [],
      loading: false,
      fetchProducts: mockFetchProducts,
      handleDelete: mockHandleDelete,
      handleUpdate: mockHandleUpdate,
    });
  });

  it('should render input, button and empty message', () => {
    const wrapper = shallow(<ProductListPage />);
    
    expect(wrapper.find('input[type="number"]').exists()).toBe(true);
    expect(wrapper.find('button').text()).toBe('Buscar');
    expect(wrapper.text()).toContain('Não existem produtos cadastrados');
  });

  it('should call fetchProducts when search button clicked with valid number', () => {
    const wrapper = mount(<ProductListPage />);
    wrapper.find('input').simulate('change', { target: { value: '3' } });
    wrapper.find('button').simulate('click');

    expect(mockFetchProducts).toHaveBeenCalledWith(3);
  });

  it('should call fetchProducts with no args when input is empty', () => {
    const wrapper = mount(<ProductListPage />);
    wrapper.find('input').simulate('change', { target: { value: '' } });
    wrapper.find('button').simulate('click');

    expect(mockFetchProducts).toHaveBeenCalledWith();
  });

  it('should display loading state', () => {
    (useProducts as jest.Mock).mockReturnValue({
      products: [],
      loading: true,
      fetchProducts: mockFetchProducts,
      handleDelete: mockHandleDelete,
      handleUpdate: mockHandleUpdate,
    });

    const wrapper = shallow(<ProductListPage />);
    expect(wrapper.text()).toContain('Carregando...');
  });

  it('should render ProductCard for each product', () => {
    const productsMock = [
      { id: 1, name: 'Prod 1', category: 'Cat A', price: 10, description: 'Desc 1', pictureUrl: '' },
      { id: 2, name: 'Prod 2', category: 'Cat B', price: 20, description: 'Desc 2', pictureUrl: '' },
    ];
    
    (useProducts as jest.Mock).mockReturnValue({
      products: productsMock,
      loading: false,
      fetchProducts: mockFetchProducts,
      handleDelete: mockHandleDelete,
      handleUpdate: mockHandleUpdate,
    });

    const wrapper = shallow(<ProductListPage />);
    expect(wrapper.find(ProductCard).length).toBe(2);
  });
});
