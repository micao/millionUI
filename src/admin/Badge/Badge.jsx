import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

import { margins, defaultTheme } from '../theme';

const StyledBadge = styled.span`
  align-self: ${({ flexAlign }) => flexAlign};
  white-space: nowrap;
  user-select: none;
  margin-right: ${({ marginRight }) => margins[marginRight]};
  margin-left: ${({ marginLeft }) => margins[marginLeft]};
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  padding: .25em .75em;
  border-radius: 1.5em;
  background-color: ${({ theme, type, color }) => {
    if (color && theme[color]) return theme[color];
    return theme[type];
  }};
  text-transform: uppercase;
  color: ${({ theme }) => theme.badgeTextColor};
  font-size: ${({ small }) => (small ? '.6em' : '.75em')};
`;

const Badge = ({
  color,
  flexAlign,
  marginBottom,
  marginRight,
  marginLeft,
  small,
  text,
  theme,
  type,
}) => (
  <StyledBadge
    marginBottom={marginBottom}
    marginRight={marginRight}
    marginLeft={marginLeft}
    flexAlign={flexAlign}
    small={small}
    theme={theme}
    type={type}
    color={color}
  >
    {text}
  </StyledBadge>
);

Badge.propTypes = {
  flexAlign: PropTypes.oneOf(['flex-start', 'center', 'flex-end']),
  small: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  marginLeft: PropTypes.oneOf(Object.keys(margins)),
  theme: PropTypes.shape({
    danger: PropTypes.string,
    success: PropTypes.string,
    badgeTextColor: PropTypes.string,
    warning: PropTypes.string,
    bodyColorLight: PropTypes.string,
  }),
  text: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['danger', 'success', 'warning', 'bodyColorLight']),
  color: PropTypes.string,
};

Badge.defaultProps = {
  color: undefined,
  flexAlign: 'flex-start',
  marginBottom: 'md',
  marginRight: 'md',
  marginLeft: null,
  small: false,
  theme: {
    danger: defaultTheme.danger,
    success: defaultTheme.success,
    badgeTextColor: defaultTheme.badgeTextColor,
    warning: defaultTheme.warning,
    bodyColorLight: defaultTheme.bodyColorLight,
  },
  type: 'success',
};

export default Badge;
