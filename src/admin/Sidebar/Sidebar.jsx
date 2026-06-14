import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import logoSquareWhite from '../../../assets/logoSquareWhite.svg';

import LinksList from './Components/Links/LinksList';
import ToggleSidebar from './Components/ToggleSidebar/ToggleSidebar';

import {
  sidebar,
  header,
  margins,
  defaultTheme,
} from '../theme';

const Wrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 35;
  height: 100%;
  width: ${({ isSidebarOpen }) => (isSidebarOpen ? sidebar.widthOpen : sidebar.widthClose)};
  overflow: hidden;
`;

const StyledSidebar = styled.nav`
  overflow-y: scroll;
  overflow-x: hidden;
  padding-right: 17px;
  width: ${({ isSidebarOpen }) => (isSidebarOpen ? `calc(${sidebar.widthOpen} + 17px)` : `calc(${sidebar.widthClose} + 17px)`)};
  height: 100vh;
  background-color: ${({ theme }) => theme.sidebar};
  transition: .2s;
`;

const StyledLogo = styled.div`
  position: sticky;
  top: 0;
  z-index: 10;
  display: block;
  width: ${({ isSidebarOpen }) => (isSidebarOpen ? sidebar.widthOpen : sidebar.widthClose)};
  height: ${header.height};
  padding: 1rem 0;
  margin-right: calc(${margins.xxl} + ${header.padding});
  background-color: ${({ theme }) => theme.main};
`;

const StyledLogoImage = styled.div`
  width: ${sidebar.widthClose};
  height: 100%;
  background-image: url('${({ theme }) => theme.logoSquareWhite}');
  background-size: contain;
  background-position: center center;
  background-repeat: no-repeat;
`;

const StyledMenuCloserWindow = styled.div`
  position: fixed;
  visibility: ${({ isSidebarOpen }) => (isSidebarOpen ? 'visible' : 'hidden')};
  top: 0;
  bottom: 0;
  left: ${sidebar.widthOpen};
  right: 0;
`;

class Sidebar extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false,
    };
    this.toggleSidebar = this.toggleSidebar.bind(this);
  }

  toggleSidebar() {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen,
    }));
  }

  render() {
    const { theme, links } = this.props;
    const { isOpen } = this.state;
    return (
      <Wrapper isSidebarOpen={isOpen}>
        <StyledSidebar theme={theme} isSidebarOpen={isOpen}>
          <StyledLogo theme={theme} isSidebarOpen={isOpen}>
            <StyledLogoImage
              theme={theme}
            />
          </StyledLogo>
          <LinksList
            links={links}
            isSidebarOpen={isOpen}
            toggleSidebar={this.toggleSidebar}
            theme={theme}
          />
          <ToggleSidebar
            isSidebarOpen={isOpen}
            toggleSidebar={this.toggleSidebar}
          />
        </StyledSidebar>
        <StyledMenuCloserWindow
          isSidebarOpen={isOpen}
          onClick={() => this.toggleSidebar()}
        />
      </Wrapper>
    );
  }
}

Sidebar.propTypes = {
  theme: PropTypes.shape({
    main: PropTypes.string,
    sidebar: PropTypes.string,
    logoSquareWhite: PropTypes.string,
    sidebarLinkText: PropTypes.string,
    sidebarLinkTextHover: PropTypes.string,
    sidebarLinkHover: PropTypes.string,
    sidebarLinkActive: PropTypes.string,
    backgroundColor: PropTypes.string,
  }),
  links: PropTypes.arrayOf(PropTypes.shape({
    linkName: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
    iconClass: PropTypes.string.isRequired,
    active: PropTypes.bool.isRequired,
  })).isRequired,
};

Sidebar.defaultProps = {
  theme: {
    main: defaultTheme.main,
    sidebar: defaultTheme.sidebar,
    logoSquareWhite,
    backgroundColor: defaultTheme.backgroundColor,
    sidebarLinkText: defaultTheme.sidebarLinkText,
    sidebarLinkTextHover: defaultTheme.sidebarLinkTextHover,
    sidebarLinkHover: defaultTheme.sidebarLinkHover,
    sidebarLinkActive: defaultTheme.sidebarLinkActive,
  },
};

export default Sidebar;
