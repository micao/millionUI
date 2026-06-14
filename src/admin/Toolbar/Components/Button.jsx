import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, toolbar, defaultTheme } from '../../theme';

import icons from '../../Icon/icons';
import Icon from '../../Icon/Icon';

const StyledLoadingContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 0 ${margins.lg};
  height: 100%;
`;

const StyledButton = styled.button`
  display: flex;
  white-space: nowrap;
  align-items: center;
  padding: 0 ${margins.lg};
  height: 100%;
  border: none;
  text-transform: uppercase;
  line-height: 0;
  font-size: ${toolbar.fontSize};
  color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
  background-color: ${({ dark, theme }) => (dark ? theme.toolbarDarkBackgroundColor : theme.toolbarLightBackgroundColor)};
  ${({ borderLeft, dark, theme }) => (borderLeft ? `border-left: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  ${({ borderRight, dark, theme }) => (borderRight ? `border-right: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  transition: .2s;
  ${({ disabled }) => (disabled ? 'opacity: .3;' : undefined)}
  &:focus { outline: none; }
  &:hover{
    color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColorHover : theme.toolbarLightTextColorHover)};
  }
  cursor: ${({ disabled }) => (disabled ? 'auto' : 'pointer')};
`;

const StyledButtonIcon = styled.i`
  font-size: ${({ size }) => size}rem;
  margin-right: .25rem;
`;

class Button extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: false,
    };
  }

  render() {
    const {
      async,
      borderLeft,
      borderRight,
      dark,
      disabled,
      theme,
      clickHandler,
      size,
      icon,
      title,
    } = this.props;
    const {
      isLoading,
    } = this.state;

    if (isLoading) {
      return (
        <StyledLoadingContainer>
          <Icon
            icon="processing"
            color="bodyColorLight"
            marginBottom={null}
            marginRight={null}
          />
        </StyledLoadingContainer>
      );
    }

    return (
      <StyledButton
        borderLeft={borderLeft}
        borderRight={borderRight}
        dark={dark}
        disabled={disabled}
        theme={theme}
        onClick={() => {
          if (disabled) return false;
          if (async) {
            return this.setState(
              { isLoading: true },
              () => clickHandler(() => this.setState({ isLoading: false })),
            );
          }
          return clickHandler();
        }}
        data-test={this.props['data-test']}
      >
        {icon && (
          <StyledButtonIcon
            size={size}
            className={`fa fa-${icons[icon]}`}
          />
        )
        }
        {title}
      </StyledButton>
    );
  }
}

Button.propTypes = {
  async: PropTypes.bool,
  borderLeft: PropTypes.bool,
  borderRight: PropTypes.bool,
  dark: PropTypes.bool,
  disabled: PropTypes.bool,
  clickHandler: PropTypes.func.isRequired,
  icon: PropTypes.oneOf(Object.keys(icons)),
  size: PropTypes.oneOf([0.875, 1, 1.5]),
  title: PropTypes.string.isRequired,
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

Button.defaultProps = {
  async: false,
  borderLeft: true,
  borderRight: true,
  dark: false,
  disabled: false,
  icon: undefined,
  size: 1,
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

export default Button;
