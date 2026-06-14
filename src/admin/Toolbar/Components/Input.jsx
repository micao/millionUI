import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, toolbar, defaultTheme } from '../../theme';
import icons from '../../Icon/icons';

const StyledInputWrapper = styled.div`
  position: relative;
  overflow: hidden;
  min-width: ${({ isFocus, minWidth }) => (isFocus ? `${minWidth}px` : '0')};
  line-height: 0;
  display: flex;
  align-items: center;
  padding: 0 ${margins.lg};
  height: 100%;
  transition: .1s;
  ${({ borderLeft, dark, theme }) => (borderLeft ? `border-left: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  ${({ borderRight, dark, theme }) => (borderRight ? `border-right: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
`;

const StyledInputIcon = styled.i`
  font-size: .875rem;
  margin-right: .25rem;
`;

const StyledInputTitle = styled.span`
  font-size: ${toolbar.fontSize};
  text-transform: uppercase;
  transition: .1s;
  opacity: ${({ isFocus }) => (!isFocus ? '1' : '0')};
`;

const StyledInputInput = styled.input`
  position: absolute;
  width: ${({ icon }) => (icon ? 'calc(100% - 40px)' : '100%')};
  left: ${({ icon }) => (icon ? '40px' : 'auto')};
  height: 100%;
  font-size: .875em;
  color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
  background-color: transparent;
  transition: .1s;
  &:focus {
    outline: none;
  }
  border: none;
  opacity: ${({ isFocus }) => (isFocus ? '1' : '0')};
`;

class Input extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isFocus: false,
    };
    this.handleFocus = this.handleFocus.bind(this);
    this.handleBlur = this.handleBlur.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  handleFocus() {
    this.setState({
      isFocus: true,
    });
  }

  handleBlur(e) {
    if (e.target.value.length > 0) return;
    this.setState({
      isFocus: false,
    });
  }

  handleChange(e) {
    const { handleChange } = this.props;
    handleChange(e.target.value);
  }

  render() {
    const {
      borderRight,
      borderLeft,
      dark,
      theme,
      minWidth,
      placeHolder,
      icon,
      value
    } = this.props;
    const {
      isFocus,
    } = this.state;
    return (
      <StyledInputWrapper
        borderLeft={borderLeft}
        borderRight={borderRight}
        dark={dark}
        theme={theme}
        isFocus={isFocus}
        minWidth={minWidth}
      >
        {
          icon && (
            <StyledInputIcon className={`fa fa-${icons[icon]}`} />
          )
        }
        <StyledInputTitle
          isFocus={isFocus}
        >
          {placeHolder}
        </StyledInputTitle>
        <StyledInputInput
          dark={dark}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onChange={this.handleChange}
          theme={theme}
          isFocus={isFocus}
          icon={icon}
          value={value}
        />
      </StyledInputWrapper>
    );
  }
}

Input.propTypes = {
  borderLeft: PropTypes.bool,
  borderRight: PropTypes.bool,
  dark: PropTypes.bool,
  handleChange: PropTypes.func.isRequired,
  minWidth: PropTypes.number,
  placeHolder: PropTypes.string.isRequired,
  icon: PropTypes.oneOf(Object.keys(icons)),
  value: PropTypes.string,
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

Input.defaultProps = {
  borderLeft: true,
  borderRight: true,
  dark: false,
  minWidth: 150,
  icon: undefined,
  value: undefined,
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

export default Input;
