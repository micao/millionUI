import React from 'react';
import styled from 'styled-components';

import theme from '../theme';

const StyledSectionWave = styled.svg`
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 90px;
  margin-bottom: -1px;

  @media (max-width: ${theme.breakpoints.lg}) {
    height: 60px;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    height: 30px;
  }
`;

const SectionWave = () => (
  <StyledSectionWave
    width="1440px"
    height="125px"
    viewBox="0 0 1440 125"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g id="Artboard" fill="#FFFFFF" fillRule="nonzero">
        <path
          d="M1439.99999,64.2823039 L1439.99999,125 L-2.27373675e-13,125 L-2.27373675e-13,-8.38440428e-13 C256.009715,77.8037426 593.535935,119.909987 961.561732,109.135354 C1129.90593,104.206767 1290.9634,88.6136783 1440,64.2822721 Z"
          id="Combined-Shape"
        />
      </g>
    </g>
  </StyledSectionWave>
);

export default SectionWave;
