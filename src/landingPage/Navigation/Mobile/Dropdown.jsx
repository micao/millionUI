import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../../theme';

const StyledMobileDropDown = styled.div`
  position: absolute;
  padding: .5rem 1.5rem;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  left: 10px;
  top: 55px;
  max-width: calc(100% - 20px);
  max-height: calc(100vh - 65px);
  background-color: #FFFFFF;
  border-radius: 4px;
  box-shadow: 1px 1px 15px 5px rgba(0,0,0,.05);
  
  @media(max-width: ${theme.breakpoints.md}) {
    max-height: calc(100vh - 140px);
  }
  
`;

const StyledArrow = styled.div`
  position: fixed;
  top: 51px;
  left: 25px;
  width: 14px;
  height: 14px;
  background-color: #FFFFFF;
  transform: rotate(45deg);
  border-radius: 2px;
`;

const Dropdown = ({ close, children }) => (
  <StyledMobileDropDown>
    <StyledArrow />
    {React.cloneElement(children, { close })}
  </StyledMobileDropDown>
);
Dropdown.propTypes = {
  close: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default Dropdown;
