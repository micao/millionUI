import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../theme';

const StyledLoadingContainer = styled.div`
  position: relative;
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
  width: 100%;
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

const LoadingCard = ({ theme, height }) => (
  <StyledLoadingContainer
    height={height}
  >
    <StyledLoadingStripe
      theme={theme}
    />
  </StyledLoadingContainer>
);

LoadingCard.propTypes = {
  height: PropTypes.number,
  theme: PropTypes.shape({
    main: PropTypes.string,
  }),
};

LoadingCard.defaultProps = {
  height: 5,
  theme: {
    main: defaultTheme.main,
  },
};

export default LoadingCard;
