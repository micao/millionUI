import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { header, margins, defaultTheme } from '../theme';

const StyledHeader = styled.header`
  position: sticky;
  display: flex;
  z-index: 30;
  top: 0px;
  padding-left: ${margins.xxl};
  width: 100%;
  height: ${header.height};
  background-color: ${({ theme }) => theme.header};
`;

const Header = ({ theme, children }) => (
  <StyledHeader theme={theme}>
    {children}
  </StyledHeader>
);

Header.propTypes = {
  children: PropTypes.node,
  theme: PropTypes.shape({
    main: PropTypes.string,
  }),
};

Header.defaultProps = {
  children: null,
  theme: {
    header: defaultTheme.header,
  },
};

export default Header;
