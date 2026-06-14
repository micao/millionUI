/* eslint-disable no-undef */

import React from 'react';
import { render, act } from '@testing-library/react';
import 'jest-styled-components';

import Notification from './Notification';

import { defaultTheme } from '../theme';

const defaultNotification = {
  type: 'success',
  message: 'Hello',
  newNotification: true,
};

function setup(customProps) {
  const props = Object.assign({
    ...customProps,
  });

  const view = render(<Notification {...props} />);

  return {
    props,
    view,
  };
}

describe('Notification', () => {
  describe('Behaviour', () => {
    it('should contain the correct message', () => {
      const { view } = setup({ notification: defaultNotification });
      expect(view.getByText('Hello')).toBeInTheDocument();
    });
    it('should be displayed the correct amount of time', () => {
      const messages = [
        { length: 3000, message: 'Hello' },
        { length: 3000, message: 'Deoij ijode iojde oijde' },
        { length: 3750, message: 'DI2 Doijed iojde oijdeoij iojde' },
        { length: 6000, message: 'Deio oijde oijde oijde iojde ojde oijde oijde' },
      ];
      messages.forEach((message) => {
        const { view } = setup({ notification: { message: '', newNotification: false, type: 'success' } });
        const spy = vi.spyOn(window, 'setTimeout');
        view.rerender(<Notification notification={{ ...defaultNotification, message: message.message }} stopNotification={() => null} />);
        expect(spy).toHaveBeenCalledWith(expect.any(Function), message.length);
        spy.mockRestore();
      });
    });
    it('should have the active class when notification changes', () => {
      vi.useFakeTimers();
      const { view } = setup({ notification: { message: 'ideijiodej', type: 'error', newNotification: false } });
      const containerNode = view.container.firstChild;
      expect(containerNode).not.toHaveClass('active');
      
      view.rerender(<Notification notification={{ message: 'ideijiodej', type: 'error', newNotification: true }} />);
      expect(containerNode).toHaveClass('active');
      
      act(() => { vi.runAllTimers(); });
      expect(containerNode).not.toHaveClass('active');
      vi.useRealTimers();
    });
  });
  describe('Styles', () => {
    it('should have the correct icon', () => {
      const { view } = setup({ notification: { type: 'success', message: 'hello' } });
      const icon = view.container.querySelector('i');
      expect(icon).toHaveClass('fa-check');
      
      view.rerender(<Notification notification={{ type: 'error', message: 'hello' }} />);
      const iconError = view.container.querySelector('i');
      expect(iconError).not.toHaveClass('fa-check');
      expect(iconError).toHaveClass('fa-times');
    });
    it('should have the correct color', () => {
      const { view } = setup({ notification: { type: 'success', message: 'hello' } });
      const containerNode = view.container.firstChild;
      expect(containerNode).toHaveStyleRule('background-color', defaultTheme.success);
      
      view.rerender(<Notification notification={{ type: 'error', message: 'hello' }} />);
      expect(containerNode).toHaveStyleRule('background-color', defaultTheme.danger);
      
      view.rerender(<Notification notification={{ type: 'warning', message: 'hello' }} />);
      expect(containerNode).toHaveStyleRule('background-color', defaultTheme.warning);
    });
  });
});
