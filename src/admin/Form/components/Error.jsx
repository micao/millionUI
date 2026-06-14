import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../../theme';

const StyledError = styled.span`
  position: absolute;
  top: 50%;
  right: ${({ rightPos }) => `${rightPos}px`};
  transform: translateY(-50%);
  font-size: .75rem;
  color: ${({ theme }) => theme.inputErrorMessageColor};
`;

const Error = ({ theme, message, rightPos }) => (
  <StyledError theme={theme} rightPos={rightPos}>
    {message}
  </StyledError>
);

Error.propTypes = {
  message: PropTypes.string.isRequired,
  rightPos: PropTypes.number,
  theme: PropTypes.shape({
    inputErrorMessageColor: PropTypes.string,
  }),
};

Error.defaultProps = {
  rightPos: 0,
  theme: {
    inputErrorMessageColor: defaultTheme.inputErrorMessageColor,
  },
};

export default Error;
