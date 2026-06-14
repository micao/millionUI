import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const StyledContent = styled.div`
  display: ${({ isMin }) => (isMin ? 'none' : 'block')};
  height: ${({ isMin }) => (isMin ? '0' : 'auto')};
`;

const Content = ({ isMin, children }) => (
  <StyledContent
    isMin={isMin}
  >
    {children}
  </StyledContent>
);

Content.propTypes = {
  children: PropTypes.node.isRequired,
  isMin: PropTypes.bool,
};

Content.defaultProps = {
  isMin: false,
};


export default Content;
