import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledLogoWrapper = styled.div`
  position: relative;
  align-self: flex-end;
  display: inline-block;
  margin: 0 3rem 0 2rem;
  height: 100%;

  @media (max-width: ${theme.breakpoints.md}) {
    position: absolute;
    margin: 0;
    float: right;
    left: 50%;
    transform: translateX(-50%);
  }
`;

const StyledLogo = styled.img`
  position: relative;
  top: 50%;
  transform: translateY(-50%);
  height: 35px;
  cursor: ${({ link }) => link ? 'pointer' : 'auto'};
`;

const Logo = ({
  isMin,
  link,
  logoMin,
  logoMax,
  logoAlt,
}) => {
  const LogoComponent = () => (
    <StyledLogoWrapper>
      <StyledLogo isMin={isMin} src={isMin ? logoMin : logoMax} alt={logoAlt} link={link} />
    </StyledLogoWrapper>
  );
  return (
    link
      ? (
        <a href={link}>
          <LogoComponent />
        </a>
      )
      : <LogoComponent />
  );
};

Logo.propTypes = {
  isMin: PropTypes.bool,
  link: PropTypes.string,
  logoMin: PropTypes.node.isRequired,
  logoMax: PropTypes.node.isRequired,
  logoAlt: PropTypes.string.isRequired,
};

Logo.defaultProps = {
  link: undefined,
  isMin: false,
};

export default Logo;
