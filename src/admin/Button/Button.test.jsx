/* eslint-disable no-undef */

import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import 'jest-styled-components';

import Button from './Button';

describe('Button', () => {
  describe('Sync', () => {
    it('should handle first click if confirmation is not mandatory', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      expect(functionMock).toHaveBeenCalledTimes(1);
    });
    it('should not execute click handler if button is disabled', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" disabled />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      expect(functionMock).toHaveBeenCalledTimes(0);
    });
    it('should not execute first click handler if confirmation is mandatory', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" confirmation />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      expect(functionMock).toHaveBeenCalledTimes(0);
    });
  });
  describe('with timer', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });
    
    it('should execute click handler if clicked after 1ms if timer is set', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" timer />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      act(() => {
        vi.advanceTimersByTime(1);
      });
      fireEvent.click(screen.getByRole('button', { name: 'Confirm ?' }));
      expect(functionMock).toHaveBeenCalledTimes(1);
    });
    it('should execute click handler if clicked after 4999ms if timer is set', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" timer />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      act(() => {
        vi.advanceTimersByTime(4999);
      });
      fireEvent.click(screen.getByRole('button', { name: 'Confirm ?' }));
      expect(functionMock).toHaveBeenCalledTimes(1);
    });
    it('should not execute click handler if clicked after 5001ms if timer is set', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" timer />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      act(() => {
        vi.advanceTimersByTime(5001);
      });
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      expect(functionMock).toHaveBeenCalledTimes(0);
    });
    it('should have cleared Interval on unmount', () => {
      const spy = vi.spyOn(global, 'clearInterval');
      const functionMock = vi.fn();
      const { unmount } = render(<Button clickHandler={functionMock} title="test" timer />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      unmount();
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });
  });
  describe('with confirmation', () => {
    it('should open a confirmation box if clicked & confirmation needed', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" confirmation />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      expect(screen.getAllByRole('button')).toHaveLength(3);
    });
    it('should not trigger action on main button click if confirmation modal is open', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" confirmation />);
      const mainButton = screen.getByRole('button', { name: 'test' });
      fireEvent.click(mainButton);
      fireEvent.click(mainButton);
      expect(functionMock).toHaveBeenCalledTimes(0);
    });
    it('should trigger clickHandler if confirmation button is clicked', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" confirmation />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
      expect(functionMock).toHaveBeenCalledTimes(1);
    });
    it('should close confirmation box if cancel button is clicked', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" confirmation />);
      fireEvent.click(screen.getByRole('button', { name: 'test' }));
      fireEvent.click(screen.getByRole('button', { name: 'No' }));
      expect(screen.getAllByRole('button')).toHaveLength(1);
    });
  });
  describe('style', () => {
    it('should have the disabled class if disabled', () => {
      const functionMock = vi.fn();
      render(<Button clickHandler={functionMock} title="test" disabled />);
      expect(screen.getByRole('button', { name: 'test' })).toHaveClass('disabled');
    });
  });
});
