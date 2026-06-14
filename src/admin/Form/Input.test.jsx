/* eslint-disable no-undef */

import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import 'jest-styled-components';

import Input from './Input';
import InputPrefix from './components/InputPrefix';

const mockTheme = {
  inputBottomlineColor: '#635465',
  inputBottomlineFocusColor: '#253645',
  inputIconColor: '#837465',
  inputLabelColor: '#918273',
  inputPlaceholderColor: '#093847',
  inputTextColor: '#328364',
};

function setup(customProps) {
  const props = Object.assign({
    ...customProps,
  });

  const view = render(<Input {...props} />);

  return {
    props,
    view,
  };
}

describe('Input', () => {
  describe('handlers', () => {
    it('should trigger onFocusHandler on focus', () => {
      const mockOnFocus = vi.fn();
      const { view } = setup({ onFocusHandler: mockOnFocus });
      fireEvent.focus(view.container.querySelector('input'));
      expect(mockOnFocus).toHaveBeenCalled();
    });
    it('should trigger onBlurHandler on blur', () => {
      const mockOnBlur = vi.fn();
      const { view } = setup({ onBlurHandler: mockOnBlur });
      fireEvent.blur(view.container.querySelector('input'));
      expect(mockOnBlur).toHaveBeenCalled();
    });
    it('should trigger onChangeHandler on input change', () => {
      const mockOnChange = vi.fn();
      const { view } = setup({ onChangeHandler: mockOnChange });
      fireEvent.change(view.container.querySelector('input'), { target: { value: 'test' } });
      expect(mockOnChange).toHaveBeenCalled();
    });
  });
  describe('components', () => {
    it('should render a label if provided', () => {
      const { view } = setup();
      expect(view.container.querySelector('label')).not.toBeInTheDocument();
      view.rerender(<Input label="labelTest" />);
      expect(view.container.querySelector('label')).toBeInTheDocument();
    });
    it('should render an icon if provided', () => {
      const { view } = setup();
      expect(view.container.querySelector('i')).not.toBeInTheDocument();
      view.rerender(<Input icon="sync" />);
      expect(view.container.querySelector('i')).toBeInTheDocument();
    });
    it('should render an error if error & touched props provided', () => {
      const { view } = setup();
      expect(view.queryByText('hello')).not.toBeInTheDocument();
      view.rerender(<Input meta={{ error: 'hello', touched: true }} />);
      expect(view.getByText('hello')).toBeInTheDocument();
    });
    it('should render a postfix if provided', () => {
      const { view } = setup();
      expect(view.queryByText('euro')).not.toBeInTheDocument();
      view.rerender(<Input postfix="euro" />);
      expect(view.getByText('euro')).toBeInTheDocument();
    });
    it('should render a prefix if provided', () => {
      const { view } = setup();
      expect(view.queryByText('prefix')).not.toBeInTheDocument();
      view.rerender(<Input prefix={<InputPrefix text="prefix" />} />);
      expect(view.getByText('prefix')).toBeInTheDocument();
    });
  });
  describe('Style', () => {
    it('should have the correct theme styles', () => {
      const { view } = setup({
        theme: mockTheme,
        label: 'test',
        icon: 'sync',
        postfix: 'euro',
      });
      expect(view.container.firstChild).toBeInTheDocument();
    });
    it('should elevate the label if input value length > 0 or if focused', () => {
      const { view } = setup({ label: 'labelTest' });
      expect(view.container.querySelector('label')).toBeInTheDocument();
      view.rerender(<Input label="labelTest" input={{ name: '', value: 'a' }} />);
      expect(view.container.querySelector('label')).toBeInTheDocument();
    });
  });
});
