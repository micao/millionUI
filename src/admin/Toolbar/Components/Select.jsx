import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, toolbar, defaultTheme } from '../../theme';

const StyledSelectWrapper = styled.div`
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

const StyledSelectText = styled.span`
  display: block;
  margin-right: ${margins.sm};
  font-size: ${toolbar.fontSize};
`;

const StyledSelectIcon = styled.i`
  font-size: .875rem;
  margin-right: .25rem;
  transition: .1s;
  ${({ isOpen }) => (isOpen ? 'transform: rotate(-180deg);' : '')}
`;

const StyledSelectList = styled.ul`
  display: ${({ isOpen }) => (isOpen ? 'inline-block' : 'none')};
  position: absolute;
  max-width: ${({ maxWidth }) => (maxWidth ? `${maxWidth}px` : 'none')};
  max-height: ${({ maxHeight }) => (maxHeight ? `${maxHeight}px` : 'none')};
  overflow-y: auto;
  top: 100%;
  left: 0;
  white-space: nowrap;
  list-style: none;
  padding: 0;
  margin: 0;
  box-shadow: 1px 1px 3px rgba(0,0,0,.1);
  cursor: pointer;
`;

const StyledSelectItem = styled.li`
  margin: 0;
  font-size: ${toolbar.fontSize};
  padding: 1rem;
  color: ${({ active, dark, theme }) => {
    if (active) return '#FFFFFF';
    if (dark) return theme.toolbarDarkTextColor;
    return theme.toolbarLightTextColor;
  }};
  background-color: ${({ active, dark, theme }) => {
    if (active) return theme.main;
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
    background-color: ${({ active, dark, theme }) => {
    if (active) return '';
    if (dark) return theme.toolbarDarkDividerColor;
    return theme.toolbarLightDividerColor;
  }};
  }
`;

class Select extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false,
    };
    this.toggleOpen = this.toggleOpen.bind(this);
    this.updateValue = this.updateValue.bind(this);
  }

  toggleOpen() {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen,
    }));
  }

  updateValue(e, value) {
    const { onChange } = this.props;
    onChange(value);
    e.stopPropagation();
    this.toggleOpen();
  }

  render() {
    const {
      borderLeft,
      borderRight,
      maxWidth,
      maxHeight,
      theme,
      dark,
      title,
      options,
      selected,
    } = this.props;
    const {
      isOpen,
    } = this.state;
    const selectedOption = selected != null ? selected.toLowerCase() : null;
    return (
      <StyledSelectWrapper
        borderLeft={borderLeft}
        borderRight={borderRight}
        onClick={this.toggleOpen}
        theme={theme}
        dark={dark}
      >
        <StyledSelectIcon
          dark={dark}
          theme={theme}
          className="fa fa-chevron-down"
          isOpen={isOpen}
        />
        <StyledSelectText
          dark={dark}
          theme={theme}
        >
          {title}
        </StyledSelectText>
        <StyledSelectList
          isOpen={isOpen}
          maxWidth={maxWidth}
          maxHeight={maxHeight}
        >
          {options.map(option => (
            <StyledSelectItem
              dark={dark}
              theme={theme}
              key={option.value}
              onClick={e => this.updateValue(e, option.value)}
              active={option.value.toLowerCase() === selectedOption}
            >
              {option.label}
            </StyledSelectItem>
          ))}
        </StyledSelectList>
      </StyledSelectWrapper>
    );
  }
}

Select.propTypes = {
  borderLeft: PropTypes.bool,
  borderRight: PropTypes.bool,
  dark: PropTypes.bool,
  options: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string,
    value: PropTypes.string,
  })).isRequired,
  maxWidth: PropTypes.number,
  maxHeight: PropTypes.number,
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
  selected: PropTypes.string,
};

Select.defaultProps = {
  borderLeft: true,
  borderRight: true,
  dark: false,
  maxWidth: 200,
  maxHeight: undefined,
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
  selected: null,
};

export default Select;
