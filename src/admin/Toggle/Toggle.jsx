/* eslint-disable no-underscore-dangle */

import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

const move = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 50px 50px; }
`;

const moveAnimationRules = css`
  ${move} 1.5s linear infinite;
`;

const StyledLoadingStripe = styled.span`
  position: absolute;
  display: inline-block;
  height: 100%;
  width: 100%;
  background-color: ${({ theme }) => theme.main};
  background-image: linear-gradient(
    -45deg,
    rgba(0,0,0,.1) 25%,
    transparent 25%,
    transparent 50%,
    rgba(0,0,0,.1) 50%,
    rgba(0,0,0,.1) 75%,
    transparent 75%,
    transparent
  );
  background-size: 25px 25px;
  animation: ${moveAnimationRules};
`;


const StyledToggleWrapper = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  margin: 0 .5em ${({ marginBottom }) => margins[marginBottom]} 0;
`;

const StyledToggle = styled.div`
  display: inline-block;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
  margin-right: ${({ label }) => (label ? margins.md : '0')};
  width: ${({ size }) => size}px;
  height: ${({ size }) => (size / 2)}px;
  border-radius: ${({ size }) => (size * 2)}px;
  background-color: ${({
    value,
    danger,
    theme,
    warning,
  }) => {
    if (value && danger) return theme.danger;
    if (!value && warning) return theme.danger;
    return value ? theme.toggleOn : theme.toggleOff;
  }};
  cursor: ${({ disabled }) => (disabled ? 'auto' : 'pointer')};
  transition: .4s;
  box-shadow: inset 1px 1px 1px 0 rgba(0,0,0,0.10);
`;

StyledToggle.displayName = 'toggle';

const getPosition = (value, size) => {
  if (value) return size / 2;
  return 0;
};

const StyledToggleSelector = styled.div`
  position: absolute;
  top: 2px;
  left: 2px;
  transform: translateX(${({ value, size }) => `${getPosition(value, size)}px`});
  width: ${({ size }) => ((size / 2) - 4)}px;
  height: ${({ size }) => ((size / 2) - 4)}px;
  border-radius: ${({ size }) => (size * 2)}px;
  background-color: ${({ value, theme }) => (value ? theme.toggleSelectorOn : theme.toggleSelectorOff)};
  box-shadow: 0 0 3px 0 rgba(0,0,0,0.10);
  transition: .1s;
`;

const StyledToggleLabel = styled.span`
  color: ${({ theme }) => theme.bodyColor};
`;

StyledToggleLabel.displayName = 'label';

class Toggle extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isWaitingForNewProps: false,
      value: props.value,
    };
    this.updateToggleValue = this.updateToggleValue.bind(this);
  }

  componentDidUpdate(prevProps) {
    if (this.props.value !== prevProps.value) {
      this.setState({ isWaitingForNewProps: false });
    }
  }

  updateToggleValue() {
    const { readonly } = this.props;
    if (readonly) return;

    const { handleSubmit, value } = this.props;
    this.setState({
      value: !value,
      isWaitingForNewProps: true,
    }, () => handleSubmit(this.state.value, () => this.setState({ isWaitingForNewProps: false })));
  }

  render() {
    const {
      marginBottom,
      label,
      danger,
      size,
      theme,
      value,
      warning,
    } = this.props;

    const {
      isWaitingForNewProps,
    } = this.state;

    return (
      <StyledToggleWrapper
        marginBottom={marginBottom}
      >
        <StyledToggle
          label={label}
          danger={danger}
          size={size}
          theme={theme}
          value={value}
          onClick={isWaitingForNewProps ? null : () => this.updateToggleValue()}
          warning={warning}
          disabled={isWaitingForNewProps}
        >
          {
            isWaitingForNewProps
              ? (
                <StyledLoadingStripe
                  theme={theme}
                />
              )
              : null
          }

          <StyledToggleSelector
            value={value}
            size={size}
            theme={theme}
          />
        </StyledToggle>
        {label
          ? (
            <StyledToggleLabel theme={theme}>
              { label }
            </StyledToggleLabel>
          )
          : null }
      </StyledToggleWrapper>
    );
  }
}

Toggle.propTypes = {
  handleSubmit: PropTypes.func.isRequired,
  label: PropTypes.string,
  danger: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  size: PropTypes.oneOf([40, 44, 46]),
  value: PropTypes.bool,
  theme: PropTypes.shape({
    bodyColor: PropTypes.string,
    danger: PropTypes.string,
    toggleOff: PropTypes.string,
    toggleOn: PropTypes.string,
    toggleSelectorOff: PropTypes.string,
    toggleSelectorOn: PropTypes.string,
  }),
  readonly: PropTypes.bool,
  warning: PropTypes.bool,
};

Toggle.defaultProps = {
  label: null,
  marginBottom: 'md',
  danger: false,
  size: 40,
  theme: {
    bodyColor: defaultTheme.bodyColor,
    danger: defaultTheme.danger,
    toggleOff: defaultTheme.toggleOff,
    toggleOn: defaultTheme.toggleOn,
    toggleSelectorOff: defaultTheme.toggleSelectorOff,
    toggleSelectorOn: defaultTheme.toggleSelectorOn,
    main: defaultTheme.main,
  },
  value: false,
  readonly: false,
  warning: false,
};

export default Toggle;
