import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import {defaultTheme, sidebar} from '../../../theme';

import LinkItem from './LinkItem';

const StyledLinks = styled.ul`
  list-style: none;
  width: calc(${sidebar.widthOpen} + 17px);
  padding: 0;
  margin: 0;
  overflow-x: hidden;
`;

const renderLinkItems = ({ links, isSidebarOpen, toggleSidebar, theme }) => (
  links.map(link => (
    <LinkItem
      key={link.linkName}
      linkName={link.linkName}
      action={link.action}
      iconClass={link.iconClass}
      active={link.active}
      isSidebarOpen={isSidebarOpen}
      toggleSidebar={toggleSidebar}
      theme={theme}
    />
  ))
);

const LinksList = ({
  links,
  isSidebarOpen,
  toggleSidebar,
  theme,
}) => (
  <StyledLinks>
    {renderLinkItems({
      links,
      isSidebarOpen,
      toggleSidebar,
      theme,
    })}
  </StyledLinks>
);

LinksList.propTypes = {
  links: PropTypes.arrayOf(PropTypes.shape({
    linkName: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
    iconClass: PropTypes.string.isRequired,
    active: PropTypes.bool.isRequired,
  })).isRequired,
  isSidebarOpen: PropTypes.bool.isRequired,
  toggleSidebar: PropTypes.func.isRequired,
  theme: PropTypes.shape({
    sidebarLinkText: PropTypes.string.isRequired,
    sidebarLinkTextHover: PropTypes.string.isRequired,
    sidebarLinkHover: PropTypes.string.isRequired,
    sidebarLinkActive: PropTypes.string.isRequired,
    backgroundColor: PropTypes.string.isRequired,
  }).isRequired,
};

export default LinksList;
