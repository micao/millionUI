import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Body from '../Text/Body';

const StyledContainer = styled.div``;
const StyledBadge = styled.div`
  transform: translateY(2px);
  display: inline-block;
  background-color: ${({ color }) => color};
  height: 1rem;
  margin-right: .5rem;
  width: 30px;
  border-radius: 4px;
  cursor: pointer;
  transition: .2s;  
`;

const ColorBadgeSelect = ({
  clickHandler,
  color,
  label,
  name,
}) => (
  <StyledContainer onClick={() => clickHandler(name)}>
    <StyledBadge color={color} />
    <Body text={label} />
  </StyledContainer>
);

ColorBadgeSelect.propTypes = {
  clickHandler: PropTypes.func.isRequired,
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
};

export default ColorBadgeSelect;
