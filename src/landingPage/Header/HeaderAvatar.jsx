import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledConnectedUser = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  right: 2rem;
  height: 100%;

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const StyledDigram = styled.div`
  display: flex;
  flex: 0 0 auto;
  margin-right: 0.75rem;
  justify-content: center;
  align-items: center;
  height: 2rem;
  width: 2rem;
  border-radius: 3rem;
  background-color: ${({ isMin, minColor, maxColor }) => (isMin ? theme.colors.solid[minColor] : theme.colors.solid[maxColor])};
  text-transform: uppercase;
  font-size: 0.875rem;
  color: ${({ isMin, maxColor }) => (isMin ? theme.colors.solid[maxColor] : theme.colors.solid.main)};
  transition: 0.5s;
`;

const StyledName = styled.div`
  flex: 0 0 auto;
  font-size: 0.875rem;
  color: ${({ isMin, minColor, maxColor }) => (isMin ? theme.colors.solid[minColor] : theme.colors.solid[maxColor])};
`;

const ConnectedUser = ({
  name,
  isMin,
  minColor,
  maxColor,
  children,
}) => {
  const digram = name
    .split(' ')
    .reduce((acc, curr) => acc + curr.slice(0, 1), '')
    .slice(0, 2);

  return (
    <StyledConnectedUser>
      <StyledDigram isMin={isMin} minColor={minColor} maxColor={maxColor}>
        {digram}
      </StyledDigram>
      <StyledName isMin={isMin} minColor={minColor} maxColor={maxColor}>
        {name}
      </StyledName>
      {children}
    </StyledConnectedUser>
  );
};

ConnectedUser.propTypes = {
  isMin: PropTypes.bool.isRequired,
  minColor: PropTypes.oneOf(Object.keys(theme.colors.solid)),
  maxColor: PropTypes.oneOf(Object.keys(theme.colors.solid)),
  name: PropTypes.string.isRequired,
  children: PropTypes.node,
};

ConnectedUser.defaultProps = {
  children: undefined,
};

ConnectedUser.defaultProps = {
  minColor: 'lightGrey',
  maxColor: 'white',
};

export default ConnectedUser;
