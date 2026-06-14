import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../theme';

const linesAnimation = keyframes`
  0% {
    stroke-dashoffset: 1000px;
  }
  100% {
    stroke-dashoffset: 0;
  }
`;

const checkAnimation = keyframes`
  0% {
    stroke-dashoffset: -100px;
  }
  100% {
    stroke-dashoffset: 900px;
  }
`;

const StyledContainer = styled.div`
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const StyledSVG = styled.svg`
  width: 150px;
  display: block;
`;

const circleAnimationRules = css`
  ${linesAnimation} .9s ease-in-out;
`;

const StyledCircle = styled.circle`
  stroke-dasharray: 1000;
  stroke-dashoffset: 0;
  animation: ${circleAnimationRules};
`;

const lineAnimationRules = css`
  ${linesAnimation} .9s .35s ease-in-out forwards;
`;

const StyledLine = styled.line`
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000px;
  animation: ${lineAnimationRules};
`;

const checkAnimationRules = css`
  ${checkAnimation} .9s .35s ease-in-out forwards
`;

const StyledCheck = styled.polyline`
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000px;
  animation: ${checkAnimationRules};
`;

const StyledLabel = styled.div`
  padding-top: 2rem;
  font-size: 1.5rem;
  font-weight: 300;
  color: ${({ theme, type }) => (type === 'success' ? theme.success : theme.danger)};
`;

const Confirmation = ({
  theme,
  label,
  type,
}) => {
  const confirmationSvg = () => (
    <StyledSVG version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130.2 130.2">
      <StyledCircle
        className="path circle"
        fill="none"
        stroke={theme.success}
        strokeWidth="6"
        strokeMiterlimit="10"
        cx="65.1"
        cy="65.1"
        r="62.1"
      />
      <StyledCheck
        className="path check"
        fill="none"
        stroke={theme.success}
        strokeWidth="6"
        strokeLinecap="round"
        strokeMiterlimit="10"
        points="100.2,40.2 51.5,88.8 29.8,67.5 "
      />
    </StyledSVG>
  );

  const errorSvg = () => (
    <StyledSVG version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130.2 130.2">
      <StyledCircle
        className="path circle"
        fill="none"
        stroke={theme.danger}
        strokeWidth="6"
        strokeMiterlimit="10"
        cx="65.1"
        cy="65.1"
        r="62.1"
      />
      <StyledLine
        className="path line"
        fill="none"
        stroke={theme.danger}
        strokeWidth="6"
        strokeLinecap="round"
        strokeMiterlimit="10"
        x1="34.4"
        y1="37.9"
        x2="95.8"
        y2="92.3"
      />
      <StyledLine
        className="path line"
        fill="none"
        stroke={theme.danger}
        strokeWidth="6"
        strokeLinecap="round"
        strokeMiterlimit="10"
        x1="95.8"
        y1="38"
        x2="34.4"
        y2="92.2"
      />
    </StyledSVG>
  );

  return (
    <StyledContainer>
      {
        type === 'success'
          ? confirmationSvg()
          : errorSvg()
      }
      {
        label.length > 1
          ? (
            <StyledLabel theme={theme} type={type}>
              {label}
            </StyledLabel>
          )
          : null
      }
    </StyledContainer>
  );

};

Confirmation.propTypes = {
  theme: PropTypes.shape({
    success: PropTypes.string,
    danger: PropTypes.string,
  }),
  label: PropTypes.string,
  type: PropTypes.oneOf(['success', 'danger']),
};

Confirmation.defaultProps = {
  theme: {
    success: defaultTheme.success,
    danger: defaultTheme.danger,
  },
  label: '',
  type: 'success',
};

export default Confirmation;
