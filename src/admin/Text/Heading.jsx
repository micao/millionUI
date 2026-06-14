import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

const StyledHeading = styled.div`
  margin: 0 ${({ marginRight, marginBottom }) => (`${margins[marginRight]} ${margins[marginBottom]}`)} 0;
  font-size: ${({ size }) => size}px;
  font-weight: ${({ roman }) => (roman ? 400 : 600)};
  text-align: ${({ align }) => align};
  color: ${({ danger, theme, light }) => {
    if (danger) return theme.danger;
    if (light) return theme.headingColorLight;
    return theme.headingColor;
  }};
  text-transform: ${({ caps }) => (caps ? 'uppercase' : 'none')};
`;

const Heading = ({
  align,
  caps,
  danger,
  light,
  marginBottom,
  marginRight,
  roman,
  size,
  theme,
  children,
}) => (
  <StyledHeading
    align={align}
    caps={caps}
    danger={danger}
    light={light}
    marginBottom={marginBottom}
    marginRight={marginRight}
    roman={roman}
    size={size}
    theme={theme}
  >
    {children}
  </StyledHeading>
);

Heading.propTypes = {
  align: PropTypes.oneOf(['left', 'center', 'right']),
  caps: PropTypes.bool,
  danger: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  theme: PropTypes.shape({
    danger: PropTypes.string,
    headingColor: PropTypes.string,
    headingColorLight: PropTypes.string,
  }),
  roman: PropTypes.bool,
  size: PropTypes.oneOf([14, 16, 20, 24, 28, 32, 36]),
  light: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

Heading.defaultProps = {
  align: 'left',
  caps: false,
  danger: false,
  light: false,
  marginBottom: 'md',
  marginRight: 'md',
  roman: false,
  size: 16,
  theme: {
    danger: defaultTheme.danger,
    headingColor: defaultTheme.headingColor,
    headingColorLight: defaultTheme.headingColorLight,
  },
};

export default Heading;
