import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Badge from '../Badge/Badge';

import { margins } from '../theme';

const StyledCard = styled.div`
  position: relative;
  overflow: hidden;
  display: inline-block;
  width: 150px;
  height: 90px;
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  background-color: #3E3E3E;
  border-radius: 4px;
  box-shadow: 1px 1px 5px 2px rgba(0,0,0,.1);
`;

const StyledCardBackground = styled.div`
  width: 100%;
  height: 100%;
  opacity: .1;
  background-image: url('https://s3.eu-central-1.amazonaws.com/periscopefiles/monogram_white.svg');
  background-position: center center;
  background-repeat: no-repeat;
  background-size: 95%;
`;

const StyledCardName = styled.span`
  position: absolute;
  user-select: none;
  left: 10px;
  bottom: 7px;
  font-size: 10px;
  color: white;
  text-transform: uppercase;
  opacity: .7;
  line-height: 130%;
`;

const StyledBadge = styled.div`
  position: absolute;
  z-index: 10;
  top: 6px;
  right: 10px;
`;

const StyledChip = styled.div`
  position: absolute;
  top: 50%;
  left: 10px;
  border-radius: 4px;
  transform: translateY(-50%);
  width: 25px;
  height: 19px;
  background-color: #1E1E1E;
`;

const Card = ({
  marginBottom,
  statusText,
  statusType,
  name,
  number,
}) => (
  <StyledCard marginBottom={marginBottom}>
    <StyledCardBackground />
    {
      statusType
        ? (
          <StyledBadge>
            <Badge text={statusText} type={statusType} marginRight={null} small />
          </StyledBadge>
        )
        : null
    }
    <StyledChip />
    <StyledCardName>
      {name}
      <br />
      {number}
    </StyledCardName>
  </StyledCard>
);

Card.propTypes = {
  statusText: PropTypes.string,
  statusType: PropTypes.oneOf(['danger', 'success', 'warning', undefined]),
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  name: PropTypes.string,
  number: PropTypes.number,
};

Card.defaultProps = {
  statusText: '',
  statusType: undefined,
  marginBottom: 'md',
  name: 'Margaret Hamilton',
  number: 32,
};

export default Card;
