import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../theme';

import logoSquareWhite from '../../../assets/logoSquareWhite.svg';

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const animationRule = css`
  ${rotate} 1.2s infinite linear;
`;

const StyledWrapper = styled.div`
  position: fixed;
  z-index: 999999999;
  overflow: none;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${({ theme }) => theme.main};
`;


const StyledLoadingAnimation = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.05);
  margin-left: -80px;
  margin-top: -80px;
`;

const StyledLoadingLineMask = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 80px;
  height: 160px;
  margin-left: -80px;
  margin-top: -80px;
  overflow: hidden;
  transform-origin: 80px 80px;
  -webkit-mask-image: -webkit-linear-gradient(top, #000000, rgba(0, 0, 0, 0));
  animation: ${animationRule};
`;

const StyledLoadingLine = styled.div`
  width: 160px;
  height: 160px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.8);
`;

const StyledLogo = styled.div`
  position: absolute;
  transform: translate(50%, 50%);
  width: 80px;
  height: 80px;
  background-image: url('${({ theme }) => theme.logoSquareWhite}');
  background-size: 75%;
  background-position: center center;
  background-repeat: no-repeat;
`;

const LoadingScreen = ({ isScreenloadingVisible, theme }) => {
  if (!isScreenloadingVisible) return null;
  return (
    <StyledWrapper
      theme={theme}
    >
      <StyledLoadingAnimation>
        <StyledLogo
          theme={theme}
        />
        <StyledLoadingLineMask>
          <StyledLoadingLine />
        </StyledLoadingLineMask>
      </StyledLoadingAnimation>
    </StyledWrapper>
  );
};

LoadingScreen.propTypes = {
  isScreenloadingVisible: PropTypes.bool,
  theme: PropTypes.shape({
    main: PropTypes.string,
    logoSquareWhite: PropTypes.string,
  }),
};

LoadingScreen.defaultProps = {
  isScreenloadingVisible: false,
  theme: {
    main: defaultTheme.main,
    logoSquareWhite,
  },
};

export default LoadingScreen;
