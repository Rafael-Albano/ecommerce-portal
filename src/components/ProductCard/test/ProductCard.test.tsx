import React from 'react';
import { shallow, mount } from 'enzyme';
import { ProductCard } from './ProductCard';
import type { Product } from '../../types/Product';

const mockProduct: Product = {
  id: 1,
  name: 'Café',
  category: 'Bebidas',
  price: 10,
  description: 'Café delicioso',
  pictureUrl: 'url',
};

describe('ProductCard', () => {
  it('deve renderizar informações do produto corretamente', () => {
    const wrapper = shallow(<ProductCard product={mockProduct} />);
    expect(wrapper.text()).toContain('Café');
    expect(wrapper.text()).toContain('Bebidas');
    expect(wrapper.text()).toContain('10');
    expect(wrapper.text()).toContain('Café delicioso');
  });

  it('deve chamar onUpdate ao salvar no modo edição', () => {
    const onUpdate = jest.fn();
    const wrapper = mount(<ProductCard product={mockProduct} onUpdate={onUpdate} />);
    wrapper.find('button').at(0).simulate('click'); // Clica em "Editar"
    wrapper.find('input').at(0).simulate('change', { target: { value: 'Novo Café' } });
    wrapper.find('button').at(0).simulate('click'); // Clica em "Salvar"
    expect(onUpdate).toHaveBeenCalledWith(expect.objectContaining({ name: 'Novo Café' }));
  });

  it('deve chamar onDelete ao confirmar no modal', () => {
    const onDelete = jest.fn();
    const wrapper = mount(<ProductCard product={mockProduct} onDelete={onDelete} />);
    wrapper.find('button').at(1).simulate('click'); // Clica em "Excluir"
    wrapper.find('button').at(0).simulate('click'); // Clica em "Sim" no modal
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  it('deve renderizar checkbox em modo upload', () => {
    const onSelect = jest.fn();
    const wrapper = shallow(
      <ProductCard product={mockProduct} isUploadMode onSelect={onSelect} selectedProducts={[]} />
    );
    expect(wrapper.find('input[type="checkbox"]')).toHaveLength(1);
    wrapper.find('input[type="checkbox"]').simulate('change', { target: { checked: true } });
    expect(onSelect).toHaveBeenCalledWith(mockProduct, true);
  });
});
