import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledRow = styled.div`
  position: relative;
  display: flex;
  min-height: ${({ minHeight }) => minHeight};
  @media (min-width: ${theme.breakpoints.sm}) {
    align-items: stretch;
    max-width: 540px;
  }
  @media (min-width: ${theme.breakpoints.md}) {
    flex-direction: row;
    max-width: 728px;
  }
  @media (min-width: ${theme.breakpoints.lg}) {
    max-width: 920px;
  }
  @media (min-width: ${theme.breakpoints.xl}) {
    max-width: 1140px;
  }
  margin: 0 auto;
`;

const Row = ({ getRefElement, minHeight, children }) => (
  <StyledRow ref={el => getRefElement(el)} minHeight={minHeight}>
    {children}
  </StyledRow>
);

Row.propTypes = {
  children: PropTypes.node.isRequired,
  getRefElement: PropTypes.func,
  minHeight: PropTypes.string,
};

Row.defaultProps = {
  getRefElement: () => null,
  minHeight: 'auto',
};

export default Row;
