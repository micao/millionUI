import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledText = styled.p`
  display: ${({ smDisplay }) => smDisplay};
  width: 100%;
  color: ${({ color }) => theme.colors.solid[color]};
  font-size: ${({ size }) => size}rem;
  font-weight: ${({ bold }) => (bold ? 600 : 300)};
  line-height: 140%;
  text-align: ${({ smAlign }) => smAlign};
  margin-bottom: ${({ marginBottom }) => theme.margins[marginBottom]};

  @media (min-width: ${theme.breakpoints.md}) {
    display: ${({ mdDisplay }) => mdDisplay};
    text-align: ${({ mdAlign }) => mdAlign};
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    display: ${({ lgDisplay }) => lgDisplay};
    text-align: ${({ lgAlign }) => lgAlign};
  }

  @media (min-width: ${theme.breakpoints.xl}) {
    display: ${({ xlDisplay }) => xlDisplay};
    text-align: ${({ xlAlign }) => xlAlign};
  }

  b,
  strong {
    font-weight: 400;
  }

  ${({ align }) => {
    if (align != null) return `text-align: ${align} !important`;
    return '';
  }};
`;

const Text = ({ children, ...props }) => (
  <StyledText {...props}>
    {children}
  </StyledText>
);

Text.propTypes = {
  align: PropTypes.oneOf(['left', 'center', 'right', null]),
  smAlign: PropTypes.oneOf(['left', 'center', 'right']),
  mdAlign: PropTypes.oneOf(['left', 'center', 'right']),
  lgAlign: PropTypes.oneOf(['left', 'center', 'right']),
  xlAlign: PropTypes.oneOf(['left', 'center', 'right']),
  smDisplay: PropTypes.oneOf(['inline-block', 'block', 'none']),
  mdDisplay: PropTypes.oneOf(['inline-block', 'block', 'none']),
  lgDisplay: PropTypes.oneOf(['inline-block', 'block', 'none']),
  xlDisplay: PropTypes.oneOf(['inline-block', 'block', 'none']),
  animation: PropTypes.bool,
  children: PropTypes.node,
  bold: PropTypes.bool,
  color: PropTypes.oneOf(Object.keys(theme.colors.solid)),
  level: PropTypes.number,
  marginBottom: PropTypes.oneOf(Object.keys(theme.margins)),
  size: PropTypes.oneOf([0.75, 0.875, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3]),
};

Text.defaultProps = {
  align: undefined,
  children: null,
  smAlign: 'left',
  mdAlign: 'left',
  lgAlign: 'left',
  xlAlign: 'left',
  smDisplay: 'block',
  mdDisplay: 'block',
  lgDisplay: 'block',
  xlDisplay: 'block',
  animation: false,
  color: 'dark',
  bold: false,
  level: 1,
  marginBottom: '5',
  size: 2,
};

export default Text;
