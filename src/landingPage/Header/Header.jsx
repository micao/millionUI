import React from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';
import ScrollStatus from '../hooks/scrollStatus';

const StyledHeader = styled.header`
  position: fixed;
  display: flex;
  z-index: 20;
  width: 100%;
  height: ${({ isMin }) => (isMin ? theme.sizes.header.height.min : theme.sizes.header.height.max)};
  background-color: ${({ isMin }) => (isMin ? 'rgba(255, 255, 255, .98)' : 'transparent')};
  box-shadow: ${({ isMin }) => (isMin ? '0px 1px 15px 5px rgba(0,0,0,.05)' : undefined)};
  transition: 0.5s;

  @media (max-width: ${theme.breakpoints.md}) {
    height: ${theme.sizes.header.height.mobile};
  }
`;

const Header = ({ children }) => {
  const scrollStatus = ScrollStatus();
  return (
    <StyledHeader
      isMin={scrollStatus.isMin}
      isScrollingDown={scrollStatus.isScrollingDown}
    >
      {
        children
          && children
            .map(child => (
              React.isValidElement(child)
                ? React.cloneElement(child, { isMin: scrollStatus.isMin || false, key: v4() })
                : null
            ))
      }
    </StyledHeader>
  );
};

Header.propTypes = {
  children: PropTypes.node,
};

Header.defaultProps = { children: undefined };

export default Header;
