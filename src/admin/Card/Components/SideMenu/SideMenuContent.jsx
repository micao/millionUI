import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const StyledSideMenuContent = styled.div`
  position: relative;
  flex: 1 1 auto;
`;

const SideMenuContent = ({ children }) => (
  <StyledSideMenuContent>
    {children}
  </StyledSideMenuContent>
);

SideMenuContent.propTypes = {
  children: PropTypes.node.isRequired,
};

export default SideMenuContent;
