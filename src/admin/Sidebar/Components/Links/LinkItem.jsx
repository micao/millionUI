import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { sidebar, defaultTheme } from '../../../theme';

const StyledLink = styled.li`
  position: relative;
  display: flex;
  align-items: center;
  height: ${sidebar.linkHeight};
  width: ${sidebar.widthOpen};
  font-size: ${sidebar.linkFontSize};
  font-weight: 400;
  color: ${({ theme }) => theme.sidebarLinkText};
  cursor: pointer;
  &:hover {
    color: ${({ theme }) => theme.sidebarLinkTextHover};
    background-color: ${({ theme }) => theme.sidebarLinkHover};
  }
  &.active {
    background-color: ${({ theme }) => theme.sidebarLinkActive};
    &::after {
      visibility: ${({ isSidebarOpen }) => (isSidebarOpen ? 'hidden' : 'visible')};
      position: absolute;
      content: '';
      top: 50%;
      transform: translateY(-50%);
      left: calc(${({ isSidebarOpen }) => (isSidebarOpen ? sidebar.widthOpen : sidebar.widthClose)} - .5em);
      opacity: ${({ isSidebarOpen }) => (isSidebarOpen ? '0' : '1')};
      width: 0; 
      height: 0;
      border-top: .5em solid transparent;
      border-bottom: .5em solid transparent;
      border-right: .5em solid ${({ theme }) => (theme.backgroundColor)};
    }
  }
`;

const StyledIcon = styled.i`
  display: inline-block;
  text-align: center;
  width: ${sidebar.widthClose};
  font-size: ${sidebar.linkIconSize};
`;

const StyledText = styled.span`
  display: inline-block;
  padding-left: 5px;
  width: calc(${sidebar.widthOpen} - ${sidebar.widthClose} - 5px);
`;

const handleClick = (action, toggleSidebar, isOpen) => {
  if (isOpen) toggleSidebar();
  action();
};

const LinkItem = ({
  action,
  toggleSidebar,
  theme,
  active,
  isSidebarOpen,
  iconClass,
  linkName,
}) => (
  <StyledLink
    onClick={() => handleClick(action, toggleSidebar, isSidebarOpen)}
    theme={theme}
    className={active ? 'active' : ''}
    isSidebarOpen={isSidebarOpen}
  >
    <StyledIcon className={iconClass} />
    <StyledText>
      {linkName}
    </StyledText>
  </StyledLink>
);

LinkItem.propTypes = {
  action: PropTypes.func.isRequired,
  active: PropTypes.bool,
  toggleSidebar: PropTypes.func.isRequired,
  theme: PropTypes.shape({
    sidebarLinkText: PropTypes.string.isRequired,
    sidebarLinkTextHover: PropTypes.string.isRequired,
    sidebarLinkHover: PropTypes.string.isRequired,
    sidebarLinkActive: PropTypes.string.isRequired,
    backgroundColor: PropTypes.string.isRequired,
  }).isRequired,
  linkName: PropTypes.string.isRequired,
  iconClass: PropTypes.string.isRequired,
  isSidebarOpen: PropTypes.bool,
};

LinkItem.defaultProps = {
  active: false,
  isSidebarOpen: false,
};

export default LinkItem;
