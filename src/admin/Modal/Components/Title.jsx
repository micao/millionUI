// Will be deprecated !

import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../../theme';

const StyledTitle = styled.div`
  font-size: 1.25rem;
  font-weight: 300;
  text-align: center;
  margin-bottom: 1rem;
  color: ${({ theme, light }) => (light ? theme.modalTextColorLight : theme.modalTextColor)};
`;

const Title = ({ theme, title, light }) => (
  <StyledTitle
    theme={theme}
    light={light}
  >
    {title}
  </StyledTitle>
);

Title.propTypes = {
  light: PropTypes.bool,
  title: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    modalTextColor: PropTypes.string,
    modalTextColorLight: PropTypes.string,
  }),
};

Title.defaultProps = {
  light: true,
  theme: {
    modalTextColor: defaultTheme.modalTextColor,
    modalTextColorLight: defaultTheme.modalTextColorLight,
  },
};

export default Title;
