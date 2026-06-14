import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const StyledContainer = styled.div`
  display: flex;
`;

const SideMenuContainer = ({ children }) => (
  <StyledContainer>
    {children}
  </StyledContainer>
);

SideMenuContainer.propTypes = {
  children: PropTypes.node.isRequired,
};

export default SideMenuContainer;
