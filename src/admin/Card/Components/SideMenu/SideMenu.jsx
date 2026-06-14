import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme, margins } from '../../../theme';

const StyledMenu = styled.div`
  padding: ${margins.xxl};
  width: ${({ width }) => width}px;
  border-right: 1px solid ${({ theme }) => theme.dividerColorLight};
  flex: 0 0 auto;
`;

const SideMenu = ({ children, theme, width }) => (
  <StyledMenu
    theme={theme}
    width={width}
  >
    {children}
  </StyledMenu>
);

SideMenu.propTypes = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.shape({
    dividerColorLight: PropTypes.string,
  }),
  width: PropTypes.oneOf([200, 300, 400]),
};

SideMenu.defaultProps = {
  theme: {
    dividerColorLight: defaultTheme.dividerColorLight,
  },
  width: 300,
};

export default SideMenu;
