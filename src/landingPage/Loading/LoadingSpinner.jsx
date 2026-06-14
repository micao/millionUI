import React from 'react';
import styled from 'styled-components';
import spinner from './assets/spinner.svg';

const StyledSpinner = styled.img`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 200px;
`;

const Loader = () => <StyledSpinner src={spinner} title="Spinner" />;

export default Loader;
