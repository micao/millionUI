import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../../theme';

const StyledButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 0 1.25rem;
`;

const StyledIcon = styled.i`
  font-size: 1.25rem;
  color: ${({ isMin }) => (isMin ? theme.colors.solid.main : theme.colors.solid.white)};
`;

const HamburgerButton = ({ clickHandler, isOpen, isMin }) => (
  <StyledButtonContainer onClick={clickHandler}>
    <StyledIcon className={`fa ${isOpen ? 'fa-times' : 'fa-bars'} fa-fw`} isMin={isMin} />
  </StyledButtonContainer>
);

HamburgerButton.propTypes = {
  clickHandler: PropTypes.func.isRequired,
  isOpen: PropTypes.bool,
  isMin: PropTypes.bool,
};

HamburgerButton.defaultProps = {
  isOpen: false,
  isMin: false,
};

export default HamburgerButton;
