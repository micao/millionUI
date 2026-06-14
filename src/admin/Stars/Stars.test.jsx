/* eslint-disable no-undef */

import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import 'jest-styled-components';

import Stars from './Stars';
import { defaultTheme } from '../theme';

function setup(customProps) {
  const props = Object.assign({
    ...customProps,
  });

  const view = render(<Stars rating={3} {...props} />);

  return {
    props,
    view,
  };
}

describe('Stars', () => {
  describe('Handlers', () => {
    it('should trigger edit mode on click, only if editable props is true', () => {
      const { view } = setup();
      
      expect(view.container.querySelectorAll('i')[0]).toHaveStyleRule('color', defaultTheme.gold);
      
      fireEvent.click(view.container.firstChild);
      expect(view.container.querySelectorAll('i')[0]).toHaveStyleRule('color', defaultTheme.gold);
      
      view.rerender(<Stars rating={3} editable={true} />);
      fireEvent.click(view.container.firstChild);
      expect(view.container.querySelectorAll('i')[0]).toHaveStyleRule('color', defaultTheme.headingColorLight);
    });
    it('should update newRating state correctly on star overing', () => {
      const { view } = setup({ editable: true });
      fireEvent.click(view.container.firstChild);
      
      fireEvent.mouseOver(view.container.querySelectorAll('i')[4]);
      expect(view.container.querySelectorAll('i')[4]).toHaveStyleRule('color', defaultTheme.main);
    });
    it('should cancel edit mode on exit key press', () => {
      const { view } = setup({ editable: true });
      fireEvent.click(view.container.firstChild);
      
      expect(view.container.querySelectorAll('i')[0]).toHaveStyleRule('color', defaultTheme.headingColorLight);
      
      fireEvent.keyDown(document, { keyCode: 27 });
      expect(view.container.querySelectorAll('i')[0]).toHaveStyleRule('color', defaultTheme.gold);
    });
    it('should trigger handleSubmit if newRating select', () => {
      const submitMock = vi.fn();
      const { view } = setup({ handleSubmit: submitMock, editable: true });
      fireEvent.click(view.container.firstChild);
      
      fireEvent.mouseOver(view.container.querySelectorAll('i')[4]);
      fireEvent.click(view.container.firstChild);
      
      expect(submitMock).toHaveBeenCalledWith(5, expect.any(Function));
    });
  });
});
