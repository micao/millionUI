import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, media } from '../theme';

const getItemSize = (size) => {
  if (typeof size === 'number') return `span ${size}`;
  if (size === 'max') return '1 / -1';
  return 'span 1';
};

const StyledListItem = styled.div`
  padding-left: ${({ paddingLeft }) => margins[paddingLeft]};
  grid-column: ${({ mdSize }) => getItemSize(mdSize)};
  
  @media (min-width: ${media.lg}) {
    grid-column: ${({ lgSize }) => getItemSize(lgSize)};
  }

  @media (min-width: ${media.xl}) {
    grid-column: ${({ xlSize }) => getItemSize(xlSize)};
  }
  
`;

const Cell = ({
  children,
  paddingLeft,
  'md-size': mdSize,
  'lg-size': lgSize,
  'xl-size': xlSize,
}) => (
  <StyledListItem
    paddingLeft={paddingLeft}
    mdSize={mdSize}
    lgSize={lgSize}
    xlSize={xlSize}
  >
    {children}
  </StyledListItem>
);

Cell.propTypes = {
  children: PropTypes.node,
  paddingLeft: PropTypes.oneOf(Object.keys(margins)),
  'md-size': PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.oneOf(['max']),
  ]),
  'lg-size': PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.oneOf(['max']),
  ]),
  'xl-size': PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.oneOf(['max']),
  ]),
};

Cell.defaultProps = {
  children: null,
  paddingLeft: 'md',
  'md-size': 1,
  'lg-size': 1,
  'xl-size': 1,
};

export default Cell;
