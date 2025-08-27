import React from 'react';
import { shallow, mount } from 'enzyme';
import { Modal } from '../Modal';

describe('Modal component', () => {
  const onCloseMock = jest.fn();
  const children = <div className="modal-content">Hello Modal</div>;

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render nothing when isOpen is false', () => {
    const wrapper = shallow(<Modal isOpen={false} onClose={onCloseMock}>{children}</Modal>);
    expect(wrapper.isEmptyRender()).toBe(true);
  });

  it('should render modal content when isOpen is true', () => {
    const wrapper = shallow(<Modal isOpen={true} onClose={onCloseMock}>{children}</Modal>);
    expect(wrapper.contains(children)).toBe(true);
  });

  it('should call onClose when clicking on overlay', () => {
    const wrapper = mount(<Modal isOpen={true} onClose={onCloseMock}>{children}</Modal>);
    
    // clicar no fundo
    wrapper.simulate('click');
    expect(onCloseMock).toHaveBeenCalledTimes(1);

    wrapper.unmount();
  });

  it('should not call onClose when clicking inside modal content', () => {
    const wrapper = mount(<Modal isOpen={true} onClose={onCloseMock}>{children}</Modal>);
    
    // clicar no conteúdo
    wrapper.find('.modal-content').simulate('click');
    expect(onCloseMock).not.toHaveBeenCalled();

    wrapper.unmount();
  });
});
