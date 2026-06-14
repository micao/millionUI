import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const sizes = {
  one: 'span 1',
  double: 'span 2',
  triple: 'span 3',
  max: '1 / -1',
};

const StyledCol = styled.div`
  display: flex;
  grid-column: ${({ size }) => sizes[size]};
  flex-direction: column;
`;

const Col = ({ children, size }) => (
  <StyledCol
    size={size}
  >
    {children}
  </StyledCol>
);

Col.propTypes = {
  size: PropTypes.oneOf(Object.keys(sizes)),
  children: PropTypes.node.isRequired,
};

Col.defaultProps = {
  size: 'one',
};

export default Col;
