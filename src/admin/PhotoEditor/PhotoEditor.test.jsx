/* eslint-disable no-undef */

import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import 'jest-styled-components';

import PhotoEditor from './PhotoEditor';

function setup(customProps) {
  const props = Object.assign({
    handleCancel: () => null,
    handleRestore: () => null,
    imgUrl: '/img#781627836.png',
    ...customProps,
  });

  const view = render(<PhotoEditor {...props} />);

  return {
    props,
    view,
  };
}

describe('PhotoEditor', () => {
  describe('Handlers', () => {
    it('should show the loader appropriately', () => {
      const handleSubmit = vi.fn();
      const { view } = setup({ handleSubmit });
      expect(view.container.querySelector('.fa-spinner')).not.toBeInTheDocument();
      
      const buttons = view.container.querySelectorAll('li');
      fireEvent.click(buttons[5]); // 'validate' button
      
      expect(view.container.querySelector('.fa-spinner')).toBeInTheDocument();
      
      view.rerender(
        <PhotoEditor
          handleCancel={() => null}
          handleRestore={() => null}
          handleSubmit={handleSubmit}
          imgUrl="/img#781627836.png"
        />
      );
      expect(view.container.querySelector('.fa-spinner')).toBeInTheDocument();
      
      view.rerender(
        <PhotoEditor
          handleCancel={() => null}
          handleRestore={() => null}
          handleSubmit={handleSubmit}
          imgUrl="/img#next123.png"
        />
      );
      expect(view.container.querySelector('.fa-spinner')).not.toBeInTheDocument();
    });
  });
});
