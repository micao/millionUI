import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import disableBodyScroll from '../../hooks/disableBodyScroll';

const StyledBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background-color: rgba(0,0,0,.3);
`;

const Backdrop = ({ clickHandler }) => {
  disableBodyScroll();
  return <StyledBackdrop onClick={clickHandler} />;
};

Backdrop.propTypes = {
  clickHandler: PropTypes.func.isRequired,
};

export default Backdrop;
