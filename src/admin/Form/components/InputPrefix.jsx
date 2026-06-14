import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../../theme';

const StyledInputPrefix = styled.span`
  align-self: center;
  font-size: 14px;
  margin-right: ${margins.md};
  color: ${({ theme, light }) => (light ? theme.bodyColorLight : theme.bodyColor)};
`;

const InputPrefix = ({ theme, light, text }) => (
  <StyledInputPrefix
    theme={theme}
    light={light}
  >
    {text}
  </StyledInputPrefix>
);

InputPrefix.propTypes = {
  light: PropTypes.bool,
  theme: PropTypes.shape({
    bodyColor: PropTypes.string,
    bodyColorLight: PropTypes.string,
  }),
  text: PropTypes.string.isRequired,
};

InputPrefix.defaultProps = {
  light: false,
  theme: {
    bodyColor: defaultTheme.bodyColor,
    bodyColorLight: defaultTheme.bodyColorLight,
  },
};

export default InputPrefix;
