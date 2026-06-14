import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../../theme';

const StyledDropdownContainer = styled.div`
  cursor: pointer;
  color: ${({ theme }) => theme.headerTextColor};
  &:hover {
    color: ${({ theme }) => theme.headerTextHoverColor};
  }
  transition: .1s;
`;

const StyledUserMenuIcon = styled.i`
  transform: ${({ isOpen }) => (isOpen ? 'rotate(-180deg)' : '')};
  transition: .1s;
  margin-left: .5em;
`;

const DropDownMenuAnimation = keyframes`
  from { transform: translateY(-10px); }
  to { transform: translateY(0px); }
`;

const dropDownAnimationRules = css`
  ${DropDownMenuAnimation} .1s ease;
`;

const StyledDropDownMenu = styled.ul`
  position: absolute;
  z-index: 20;
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  right: -1.7em;
  top: 90%;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: center;
  transition: opacity .1s ease;
  border-radius: 4px;
  animation: ${({ isOpen }) => (isOpen ? dropDownAnimationRules : 'none')};
  box-shadow: 1px 1px 3px 1px rgba(0,0,0,.1);
`;

const StyledDopdownMenuItem = styled.li`
  padding: 1em 1.5em;
  white-space: nowrap;
  width: 100%;
  background-color: ${({ theme }) => theme.dropDownMenuColor};
  color: ${({ theme }) => theme.dropDownMenuTextColor};
  &:hover {
    background-color: ${({ theme }) => theme.dropDownMenuHoverColor};
    color: ${({ theme }) => theme.dropDownMenuTextHoverColor};
  }
  &:first-of-type {
    border-radius: 4px 4px 0px 0px;
    &::after {
      position: absolute;
      content: '';
      top: 0;
      right: 1.5em;
      width: 0;
      height: 0;
      border-left: .5em solid transparent;
      border-right: .5em solid transparent;
      border-bottom: .5em solid ${({ theme }) => theme.dropDownMenuColor};
      transform: translateY(-99%);
    }
  }
  &:first-of-type:hover {
    &::after {
      border-bottom-color: ${({ theme }) => theme.dropDownMenuHoverColor};
    }
  }
  &:last-of-type {
    border-radius: 0px 0px 4px 4px;
  }
  &:not(:last-of-type){
    border-bottom: 1px solid ${({ theme }) => theme.dropDownMenuHoverColor};
  }
`;

const StyledMenuCloserWindow = styled.div`
  z-index: 19;
  position: fixed;
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
`;

class DropDownMenu extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false,
    };
    this.toggleMenu = this.toggleMenu.bind(this);
  }

  toggleMenu() {
    this.setState({ isOpen: !this.state.isOpen });
  }

  render() {
    const {
      theme,
      title,
      links,
    } = this.props;
    const {
      isOpen,
    } = this.state;
    return (
      <StyledDropdownContainer
        theme={theme}
        onClick={() => this.toggleMenu()}
      >
        {title}
        <StyledUserMenuIcon className="fa fa-angle-down" isOpen={isOpen} />
        <StyledDropDownMenu theme={theme} isOpen={isOpen}>
          {links.map(link => (
            <StyledDopdownMenuItem
              key={link.title}
              theme={theme}
              onClick={() => link.action()}
            >
              {link.title}
            </StyledDopdownMenuItem>
          ))}
        </StyledDropDownMenu>
        <StyledMenuCloserWindow isOpen={isOpen} onClick={() => this.toggleMenu()} />
      </StyledDropdownContainer>
    );
  }
}

DropDownMenu.propTypes = {
  links: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
  })).isRequired,
  theme: PropTypes.shape({
    dropDownMenuColor: PropTypes.string,
    dropDownMenuHoverColor: PropTypes.string,
    dropDownMenuTextColor: PropTypes.string,
    dropDownMenuTextHoverColor: PropTypes.string,
    headerTextColor: PropTypes.string,
    headerTextHoverColor: PropTypes.string,
  }),
  title: PropTypes.string.isRequired,
};

DropDownMenu.defaultProps = {
  theme: {
    dropDownMenuColor: defaultTheme.dropDownMenuColor,
    dropDownMenuHoverColor: defaultTheme.dropDownMenuHoverColor,
    dropDownMenuTextColor: defaultTheme.dropDownMenuTextColor,
    dropDownMenuTextHoverColor: defaultTheme.dropDownMenuTextHoverColor,
    headerTextColor: defaultTheme.headerTextColor,
    headerTextHoverColor: defaultTheme.headerTextHoverColor,
  },
};

export default DropDownMenu;
