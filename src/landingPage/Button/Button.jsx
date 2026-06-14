import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const sizes = {
  sm: {
    padding: '.25rem .75rem',
    fontSize: '.875rem',
    borderRadius: '4px',
  },
  md: {
    padding: '.5rem 1rem',
    fontSize: '.875rem',
    borderRadius: '4px',
  },
  lg: {
    padding: '.6rem 1.5rem',
    fontSize: '1rem',
    borderRadius: '3.5rem',
  },
};

const colors = {
  magenta: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.solid.magenta,
    textColor: theme.colors.solid.magenta,
    hover: {
      borderColor: theme.colors.solid.magenta,
      backgroundColor: theme.colors.solid.magenta,
      textColor: '#FFFFFF',
    },
  },
  magentaInvert: {
    backgroundColor: theme.colors.solid.magenta,
    borderColor: theme.colors.solid.magenta,
    textColor: '#FFFFFF',
    hover: {
      borderColor: '#FFFFFF',
      backgroundColor: '#FFFFFF',
      textColor: theme.colors.solid.magenta,
    },
  },
  main: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.solid.main,
    textColor: theme.colors.solid.main,
    hover: {
      borderColor: theme.colors.solid.main,
      backgroundColor: theme.colors.solid.main,
      textColor: '#FFFFFF',
    },
  },
  mainInvert: {
    backgroundColor: theme.colors.solid.main,
    borderColor: theme.colors.solid.main,
    textColor: '#FFFFFF',
    hover: {
      borderColor: theme.colors.solid.main,
      backgroundColor: 'transparent',
      textColor: theme.colors.solid.main,
    },
  },
  whiteInvert: {
    backgroundColor: 'transparent',
    borderColor: '#FFFFFF',
    textColor: '#FFFFFF',
    hover: {
      borderColor: '#FFFFFF',
      backgroundColor: '#FFFFFF',
      textColor: theme.colors.solid.main,
    },
  },
};

const StyledButton = styled.button`
  font-size: ${({ size }) => sizes[size].fontSize};
  padding: ${({ size }) => sizes[size].padding};
  border: 1px solid ${({ color }) => colors[color].borderColor};
  background-color: ${({ color }) => colors[color].backgroundColor};
  color: ${({ color }) => colors[color].textColor};
  border-radius: ${({ size }) => sizes[size].borderRadius};
  font-weight: 400;
  cursor: pointer;
  transition: 0.1s;
  width: ${({ fullWidth }) => (fullWidth ? '100%' : 'auto')};
  margin-bottom: ${({ marginBottom }) => theme.margins[marginBottom]} !important;
  margin-right: ${({ marginRight }) => theme.margins[marginRight]} !important;
  text-align: center;

  &.disabled {
    opacity: 0.3;
    cursor: auto;
  }

  &:not(.disabled) {
    &:hover {
      border: 1px solid ${({ color }) => colors[color].hover.borderColor};
      background-color: ${({ color }) => colors[color].hover.backgroundColor};
      color: ${({ color }) => colors[color].hover.textColor};
      ${({ noShadow }) => (noShadow ? '' : 'box-shadow: 1px 1px 10px 5px rgba(0,0,0,.05);')}
    }
  }
`;

const Button = (props) => {
  const {
    disabled,
    clickHandler,
    testId,
    children,
    link,
    external,
  } = props;
  return (
    <StyledButton
      className={disabled ? 'disabled' : ''}
      onClick={() => { if (!disabled && clickHandler) clickHandler(); }}
      data-testid={testId}
      as={link ? 'a' : undefined}
      href={link}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

Button.propTypes = {
  clickHandler: PropTypes.func,
  children: PropTypes.node.isRequired,
  color: PropTypes.oneOf(Object.keys(colors)),
  disabled: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(theme.margins)),
  marginRight: PropTypes.oneOf(Object.keys(theme.margins)),
  fullWidth: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  noShadow: PropTypes.bool,
  testId: PropTypes.string,
  link: PropTypes.string,
  external: PropTypes.bool,
};

Button.defaultProps = {
  link: undefined,
  external: false,
  clickHandler: () => null,
  color: 'magenta',
  disabled: undefined,
  marginBottom: '5',
  marginRight: '0',
  fullWidth: false,
  noShadow: false,
  size: 'md',
  testId: undefined,
};

export default Button;

const StyledButtonsColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ButtonsColumn = ({ children }) => (
  <StyledButtonsColumn>
    {children}
  </StyledButtonsColumn>
);

ButtonsColumn.propTypes = {
  children: PropTypes.node.isRequired,
};
