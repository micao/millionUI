/* eslint-disable no-undef */

import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import 'jest-styled-components';

import { margins } from '../theme';

import Toggle from './Toggle';

const theme = {
  bodyColor: '#909883',
  toggleOff: '#736465',
  toggleOn: '#938485',
  danger: '#837475',
};

function setup(customProps) {
  const props = Object.assign({
    ...customProps,
  });

  const mockSubmit = vi.fn();

  const view = render(
    <Toggle
      handleSubmit={mockSubmit}
      label="Toggle"
      {...props}
    />,
  );

  return {
    mockSubmit,
    view,
  };
}

describe('Toggle', () => {
  describe('Style', () => {
    it('should have the correct styles', () => {
      const { view } = setup({ theme });
      const label = view.getByText('Toggle');
      expect(label).toHaveStyleRule('color', theme.bodyColor);
      
      const toggle = view.container.firstChild.firstChild; // StyledToggle
      expect(toggle).toHaveStyleRule('background-color', theme.toggleOff);
      
      view.rerender(<Toggle handleSubmit={() => {}} label="Toggle" theme={theme} warning={true} />);
      expect(view.container.firstChild.firstChild).toHaveStyleRule('background-color', theme.danger);
      
      view.rerender(<Toggle handleSubmit={() => {}} label="Toggle" theme={theme} value={true} />);
      expect(view.container.firstChild.firstChild).toHaveStyleRule('background-color', theme.toggleOn);
      
      view.rerender(<Toggle handleSubmit={() => {}} label="Toggle" theme={theme} danger={true} value={true} />);
      expect(view.container.firstChild.firstChild).toHaveStyleRule('background-color', theme.danger);
      expect(view.container.firstChild.firstChild).toHaveStyleRule('margin-right', margins.md);
      
      view.rerender(<Toggle handleSubmit={() => {}} theme={theme} />);
      expect(view.container.firstChild.firstChild).toHaveStyleRule('margin-right', '0');
    });
  });
  describe('component', () => {
    it('should have the correct label text', () => {
      const { view } = setup();
      expect(view.getByText('Toggle')).toBeInTheDocument();
    });
  });
  describe('handlers', () => {
    it('should trigger handleSubmit on click w/ right value', () => {
      const { view, mockSubmit } = setup({ value: true });
      const toggle = view.container.firstChild.firstChild;
      fireEvent.click(toggle);
      expect(mockSubmit).toHaveBeenCalledWith(false, expect.any(Function));
      
      view.rerender(<Toggle handleSubmit={mockSubmit} label="Toggle" value={false} />);
      fireEvent.click(view.container.firstChild.firstChild);
      expect(mockSubmit).toHaveBeenCalledWith(true, expect.any(Function));
    });
    it('should not trigger handleSubmit if readonly props is provided', () => {
      const { view, mockSubmit } = setup({ readonly: true });
      const toggle = view.container.firstChild.firstChild;
      fireEvent.click(toggle);
      expect(mockSubmit).not.toHaveBeenCalled();
    });
  });
});