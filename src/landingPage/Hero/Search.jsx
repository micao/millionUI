import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledSearchContainer = styled.div`
  display: inline-block;
  position: relative;
  width: 70%;
  max-width: 350px;
`;

const StyledSearchIcon = styled.i`
  position: absolute;
  top: 50%;
  left: 10px;
  color: ${theme.colors.solid.lightGrey};
  transform: translateY(-50%);
`;

const StyledSearchInput = styled.input.attrs(() => ({
  type: 'text',
}))`
  font-size: 16px;
  border: none;
  border-radius: 4px;
  width: 100%;
  padding: .5rem .75rem .5rem 2rem;
  color: ${theme.colors.solid.lightGrey};
  transition: .2s;
  &:focus {
    box-shadow: 1px 1px 10px 5px rgba(0,0,0,.1);
    outline: none;
  }
`;

const Search = ({ value, onChange }) => (
  <StyledSearchContainer>
    <StyledSearchIcon className="fa fa-search" />
    <StyledSearchInput
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  </StyledSearchContainer>
);

Search.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Search;
