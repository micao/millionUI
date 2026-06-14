import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';
import icons from './icons';

const StyledIcon = styled.i`
  color: ${({ color }) => color};
  font-size: ${({ size }) => size}rem;
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  margin-right: ${({ marginRight }) => margins[marginRight]};
`;

const Icon = ({
  icon,
  marginBottom,
  marginRight,
  color,
  size,
  theme,
}) => (
  <StyledIcon
    className={`fa fa-${icons[icon]}`}
    marginBottom={marginBottom}
    marginRight={marginRight}
    color={theme[color]}
    theme={theme}
    size={size}
  />
);

Icon.propTypes = {
  theme: PropTypes.shape({
    danger: PropTypes.string,
    warning: PropTypes.string,
    success: PropTypes.string,
    bodyColor: PropTypes.string,
    bodyColorLight: PropTypes.string,
    main: PropTypes.string,
  }),
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  color: PropTypes.oneOf(['danger', 'warning', 'success', 'bodyColor', 'bodyColorLight', 'main']),
  icon: PropTypes.oneOf(Object.keys(icons)).isRequired,
  size: PropTypes.oneOf([0.75, 0.875, 1, 1.25, 1.5, 2]),
};

Icon.defaultProps = {
  marginBottom: 'md',
  marginRight: 'md',
  color: 'bodyColor',
  size: 1,
  theme: {
    danger: defaultTheme.danger,
    warning: defaultTheme.warning,
    success: defaultTheme.success,
    bodyColor: defaultTheme.bodyColor,
    bodyColorLight: defaultTheme.bodyColorLight,
    main: defaultTheme.main,
  },
};

export default Icon;
