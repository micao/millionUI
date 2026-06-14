import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../theme';

const StyledLoadingContainer = styled.div`
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  height: ${({ height }) => height}px;
`;

const move = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 50px 50px; }
`;

const moveAnimationRules = css`
  ${move} .5s linear infinite;
`;

const StyledLoadingStripe = styled.span`
  position: absolute;
  display: inline-block;
  height: 100%;
  width: ${({ width }) => `${width}%`};
  background-color: ${({ theme }) => theme.main};
  background-image: linear-gradient(
    -45deg,
    rgba(0,0,0,.1) 25%,
    transparent 25%,
    transparent 50%,
    rgba(0,0,0,.1) 50%,
    rgba(0,0,0,.1) 75%,
    transparent 75%,
    transparent
  );
  background-size: 50px 50px;
  animation: ${moveAnimationRules};
`;

const LoadingBar = ({ theme, height, width }) => (
  <StyledLoadingContainer
    height={height}
  >
    <StyledLoadingStripe
      theme={theme}
      width={width}
    />
  </StyledLoadingContainer>
);

LoadingBar.propTypes = {
  height: PropTypes.number,
  theme: PropTypes.shape({
    main: PropTypes.string,
  }),
  width: PropTypes.number,
};

LoadingBar.defaultProps = {
  height: 10,
  width: 50,
  theme: {
    main: defaultTheme.main,
  },
};

export default LoadingBar;
