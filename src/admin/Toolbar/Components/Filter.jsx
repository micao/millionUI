import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, toolbar, defaultTheme } from '../../theme';

const StyledFilterWrapper = styled.div`
  display: flex;
  align-items: center;
  text-transform: uppercase;
  line-height: 0;
  padding: 0 ${margins.lg};
  ${({ borderLeft, dark, theme }) => (borderLeft ? `border-left: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  ${({ borderRight, dark, theme }) => (borderRight ? `border-right: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
  position: relative;
  height: 100%;
  cursor: pointer;
  &:hover {
    color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColorHover : theme.toolbarLightTextColorHover)};
  }
`;

const StyledFilterText = styled.span`
  display: block;
  margin-right: ${margins.sm};
  font-size: ${toolbar.fontSize};
`;

const StyledFilterIcon = styled.i`
  font-size: .875rem;
  margin-right: .25rem;
  transition: .1s;
  ${({ isOpen }) => (isOpen ? 'transform: rotate(-180deg);' : '')}
`;

const StyledFilterList = styled.ul`
  display: ${({ isOpen }) => (isOpen ? 'inline-block' : 'none')};
  position: absolute;
  max-width: 200px;
  top: 100%;
  left: 0;
  white-space: nowrap;
  list-style: none;
  padding: 0;
  margin: 0;
  box-shadow: 1px 1px 3px rgba(0,0,0,.1);
  cursor: pointer;
`;

const StyledFilterCheckbox = styled.span`
  width: 16px;
  height: 16px;
  margin-right: .5rem;
  border-radius: 2px;
  border: 1px solid ${({ dark, theme }) => {
    if (dark) return theme.toolbarDarkTextColor;
    return theme.toolbarLightTextColor;
  }};
`;

const StyledFilterCheckboxIcon = styled.i`
  opacity: ${({ checked }) => (checked ? '1' : '0')};
`;

const StyledFilterItem = styled.li`
  margin: 0;
  font-size: ${toolbar.fontSize};
  padding: 1rem;
  color: ${({ dark, theme }) => {
    if (dark) return theme.toolbarDarkTextColor;
    return theme.toolbarLightTextColor;
  }};
  background-color: ${({ dark, theme }) => {
    if (dark) return theme.toolbarDarkBackgroundColor;
    return theme.toolbarLightBackgroundColor;
  }};
  border-bottom: 1px solid ${({ dark, theme }) => (dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};
  &:first-of-type {
    border-top: 1px solid ${({ dark, theme }) => (dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};
  }
  &:last-of-type {
    border: none;
  }
  &:hover {
    background-color: ${({ dark, theme }) => {
    if (dark) return theme.toolbarDarkDividerColor;
    return theme.toolbarLightDividerColor;
  }};
  }
`;

class Filter extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      value: '',
      isOpen: false,
    };
    this.toggleOpen = this.toggleOpen.bind(this);
    this.clickHandler = this.clickHandler.bind(this);
  }

  toggleOpen() {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen,
    }));
  }

  clickHandler(e, name) {
    const { onChange } = this.props;
    e.stopPropagation();
    this.setState(prevState => ({
      [name]: !prevState[name],
    }));
    onChange({ [name]: !this.state[name] });
  }

  render() {
    const {
      dark,
      borderLeft,
      borderRight,
      theme,
      title,
      options,
    } = this.props;
    const {
      isOpen,
    } = this.state;
    return (
      <StyledFilterWrapper
        dark={dark}
        borderLeft={borderLeft}
        borderRight={borderRight}
        onClick={this.toggleOpen}
        theme={theme}
      >
        <StyledFilterIcon
          dark={dark}
          theme={theme}
          className="fa fa-chevron-down"
          isOpen={isOpen}
        />
        <StyledFilterText
          dark={dark}
          theme={theme}
        >
          {title}
        </StyledFilterText>
        <StyledFilterList
          isOpen={isOpen}
        >
          {options.map(option => (
            <StyledFilterItem
              dark={dark}
              theme={theme}
              key={option}
              onClick={e => this.clickHandler(e, option)}
            >
              <StyledFilterCheckbox>
                <StyledFilterCheckboxIcon
                  checked={this.state[option]}
                  className="fa fa-check fa-fw"
                />
              </StyledFilterCheckbox>
              {this.state[option]}
              {option}
            </StyledFilterItem>
          ))}
        </StyledFilterList>
      </StyledFilterWrapper>
    );
  }
}

Filter.propTypes = {
  borderLeft: PropTypes.bool,
  borderRight: PropTypes.bool,
  dark: PropTypes.bool,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  theme: PropTypes.shape({
    toolbarDarkTextColor: PropTypes.string,
    toolbarLightTextColor: PropTypes.string,
    toolbarDarkTextColorHover: PropTypes.string,
    toolbarLightTextColorHover: PropTypes.string,
    toolbarDarkDividerColor: PropTypes.string,
    toolbarLightDividerColor: PropTypes.string,
    toolbarDarkBackgroundColor: PropTypes.string,
    toolbarLightBackgroundColor: PropTypes.string,
  }),
};

Filter.defaultProps = {
  borderLeft: true,
  borderRight: true,
  dark: false,
  theme: {
    toolbarDarkTextColor: defaultTheme.toolbarDarkTextColor,
    toolbarLightTextColor: defaultTheme.toolbarLightTextColor,
    toolbarDarkTextColorHover: defaultTheme.toolbarDarkTextColorHover,
    toolbarLightTextColorHover: defaultTheme.toolbarLightTextColorHover,
    toolbarDarkDividerColor: defaultTheme.toolbarDarkDividerColor,
    toolbarLightDividerColor: defaultTheme.toolbarLightDividerColor,
    toolbarDarkBackgroundColor: defaultTheme.toolbarDarkBackgroundColor,
    toolbarLightBackgroundColor: defaultTheme.toolbarLightBackgroundColor,
  },
};

export default Filter;
