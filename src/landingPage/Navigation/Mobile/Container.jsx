import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../../theme';

const StyledContainer = styled.nav`
  z-index: 100;
  
  @media(min-width: ${theme.breakpoints.md}) {
    display: none;
  }
  
`;

const Container = ({ children }) => (
  <StyledContainer>
    {children}
  </StyledContainer>
);

Container.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Container;
