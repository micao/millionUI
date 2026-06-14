import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../theme';

const getColor = (theme, color) => {
  switch (color) {
    case 'default':
      return theme.loadingSectionColor;
    default:
      return color;
  }
};

const StyledLoadingWrapper = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  width: 150px;
  height: 150px;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
`;

const StyledLoadingIcon = styled.i`
  color: ${({ theme, color }) => getColor(theme, color)};
  font-size: ${({ size }) => size}rem;
`;

const LoadingSection = ({ theme, color, size }) => (
  <StyledLoadingWrapper>
    <StyledLoadingIcon
      className="fa fa-cog fa-spin"
      theme={theme}
      color={color}
      size={size}
    />
  </StyledLoadingWrapper>
);

LoadingSection.propTypes = {
  color: PropTypes.string,
  size: PropTypes.oneOf([3, 6]),
  theme: PropTypes.shape({
    loadingSectionColor: PropTypes.string,
  }),
};

LoadingSection.defaultProps = {
  color: 'default',
  size: 6,
  theme: {
    loadingSectionColor: defaultTheme.loadingSectionColor,
  },
};

export default LoadingSection;
