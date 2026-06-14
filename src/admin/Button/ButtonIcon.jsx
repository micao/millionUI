import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import icons from '../Icon/icons';
import { margins, defaultTheme } from '../theme';

const StyledButton = styled.button`
  align-self: ${({ valign }) => valign};
  border: none;
  background: transparent;
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  margin-right: ${({ marginRight }) => margins[marginRight]};
  padding: 0;
  cursor: pointer;
  &:focus {
    outline: none;
  }
`;

const StyledIcon = styled.i`
  color: ${({ theme }) => theme.buttonIconColor};
  transition: .2s;
  font-size: ${({ size }) => `${size}rem`};
  &:hover {
    color: ${({ theme }) => theme.buttonIconColorHover}
  }
`;

const ButtonIcon = ({
  clickHandler,
  marginBottom,
  marginRight,
  theme,
  icon,
  size,
  valign,
}) => (
  <StyledButton
    onClick={clickHandler}
    marginBottom={marginBottom}
    marginRight={marginRight}
    valign={valign}
  >
    <StyledIcon
      theme={theme}
      size={size}
      className={`fa fa-${icons[icon]}`}
    />
  </StyledButton>
);

ButtonIcon.propTypes = {
  clickHandler: PropTypes.func.isRequired,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  theme: PropTypes.shape({
    buttonIconColor: PropTypes.string,
    buttonIconColorHover: PropTypes.string,
  }),
  icon: PropTypes.oneOf(Object.keys(icons)).isRequired,
  size: PropTypes.oneOf([0.5, 0.75, 0.875, 1]),
  valign: PropTypes.oneOf(['flex-start', 'center', 'flex-end']),
};

ButtonIcon.defaultProps = {
  marginBottom: 'md',
  marginRight: 'md',
  size: 1,
  theme: {
    buttonIconColor: defaultTheme.buttonIconColor,
    buttonIconColorHover: defaultTheme.buttonIconColorHover,
  },
  valign: 'flex-start',
};

export default ButtonIcon;
