import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { sidebar, defaultTheme } from '../../../theme';

const StyledToggle = styled.button`
  border: none;
  width: ${sidebar.widthClose};
  padding: 0;
  margin: 0;
  height: ${sidebar.linkHeight};
  background-color: ${({ theme }) => theme.sidebarToggle};
  color: ${({ theme }) => theme.sidebarToggleIcon};
  cursor: pointer;
  &:focus {
    outline: none;
  }
`;

const StyledIcon = styled.i`
  width: ${sidebar.widthClose};
  font-size: ${sidebar.linkIconSize};
`;

const ToggleSidebar = ({ toggleSidebar, theme, isSidebarOpen }) => (
  <StyledToggle
    onClick={() => toggleSidebar()}
    theme={theme}
    aria-hidden="true"
  >
    <StyledIcon className={isSidebarOpen ? 'fa fa-arrow-left' : 'fa fa-indent'} />
  </StyledToggle>
);

ToggleSidebar.propTypes = {
  isSidebarOpen: PropTypes.bool.isRequired,
  theme: PropTypes.shape({
    sidebarToggle: PropTypes.string,
    sidebarToggleIcon: PropTypes.string,
  }),
  toggleSidebar: PropTypes.func.isRequired,
};

ToggleSidebar.defaultProps = {
  theme: {
    sidebarToggle: defaultTheme.sidebarToggle,
    sidebarToggleIcon: defaultTheme.sidebarToggleIcon,
  },
};

export default ToggleSidebar;
