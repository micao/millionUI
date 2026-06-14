/* eslint-disable no-undef */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import 'jest-styled-components';

import ButtonIcon from './ButtonIcon';

function setup(customProps) {
  const props = Object.assign({
    icon: 'sync',
    ...customProps,
  });

  const view = render(<ButtonIcon {...props} />);

  return {
    props,
    view,
  };
}

describe('ButtonIcon', () => {
  describe('Handlers', () => {
    it('should trigger onClickHandler on click', () => {
      const mockOnClick = vi.fn();
      setup({ clickHandler: mockOnClick });
      fireEvent.click(screen.getByRole('button'));
      expect(mockOnClick).toHaveBeenCalled();
    });
  });
});
