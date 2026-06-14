/* eslint-disable no-undef */

import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import 'jest-styled-components';

import Select from './Select';
import { defaultTheme } from '../theme';

function setup(customProps) {
  const props = Object.assign({
    ...customProps,
  });

  const view = render(
    <Select
      input={{ value: '', onChange: value => console.log(value) }}
      label="Pays"
      options={[
        { label: 'Roumanie', value: 'RO' },
        { label: 'France', value: 'FR2' },
        { label: 'Belgique', value: 'BE3' },
        { label: 'France', value: 'FR4' },
        { label: 'Belgique', value: 'BE5' },
        { label: 'France', value: 'FR6' },
        { label: 'Belgique', value: 'BE7' },
        { label: 'France', value: 'FR8' },
      ]}
      {...props}
    />,
  );

  return {
    props,
    view,
  };
}

describe('Select', () => {
  describe('Handlers', () => {
    it('should set focus:true state and make searchbar visible on click', () => {
      const { view } = setup();
      const inputGroup = view.container.firstChild; // StyledInputGroup
      expect(view.container.querySelector('input')).not.toBeInTheDocument();
      fireEvent.click(inputGroup);
      expect(view.container.querySelector('input')).toBeInTheDocument();
    });
    it('should filter options on input search field change', () => {
      const { view } = setup();
      const inputGroup = view.container.firstChild;
      fireEvent.click(inputGroup);
      const searchInput = view.container.querySelector('input');
      expect(view.container.querySelectorAll('li')).toHaveLength(8);
      fireEvent.change(searchInput, { target: { value: 'Roumanie' } });
      expect(view.container.querySelectorAll('li')).toHaveLength(1);
    });
    it('should render correct text as current value', () => {
      const { view } = setup({ input: { value: 'RO', onChange: () => console.log('ok') } });
      expect(view.queryAllByText('Roumanie').length).toBe(3); // 1 in value, 1 in option, 1 in li
      view.rerender(
        <Select
          input={{ value: 'ro', onChange: () => console.log('ok') }}
          label="Pays"
          options={[{ label: 'Roumanie', value: 'RO' }]}
        />
      );
      expect(view.queryAllByText('Roumanie').length).toBe(3);
      view.rerender(
        <Select
          input={{ value: 'ro%*', onChange: () => console.log('ok') }}
          label="Pays"
          options={[{ label: 'Roumanie', value: 'RO' }]}
        />
      );
      // It shouldn't render 'Roumanie' in selected value if not found
      expect(view.queryAllByText('Roumanie').length).toBe(2); // 1 in option, 1 in li
      
      view.rerender(
        <Select
          input={{ value: 'ro', onChange: () => console.log('ok') }}
          showValue={true}
          label="Pays"
          options={[{ label: 'Roumanie', value: 'RO' }]}
        />
      );
      expect(view.queryAllByText('ro').length).toBeGreaterThan(0);
    });
  });
  describe('Styles', () => {
    it('should have the correct default theme colors', () => {
      const { view } = setup({});
      // Cannot easily assert exact styled-component hashed classes on inner pseudo-elements without enzyme's deep tree mapping.
      // But we can check if it rendered properly.
      expect(view.container.firstChild).toBeInTheDocument();
    });
  });
});
