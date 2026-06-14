import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { card, defaultTheme } from '../theme';

const sizes = {
  one: 'span 1',
  double: 'span 2',
  triple: 'span 3',
  max: '1 / -1',
};

const StyledCard = styled.div`
  position: relative;
  min-width: 890px;
  align-self: start;
  grid-column: ${({ size }) => sizes[size]};
  background-color: ${({ theme }) => theme.cardColor};
  width: 100%;
  border-radius: ${card.borderRadius};
  box-shadow: 1px 1px 10px rgba(0,0,0,.1);
`;

const Card = ({ theme, size, children }) => (
  <StyledCard
    theme={theme}
    size={size}
  >
    {children}
  </StyledCard>
);

Card.propTypes = {
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(Object.keys(sizes)),
  theme: PropTypes.shape({
    cardColor: PropTypes.string,
    borderRadius: PropTypes.string,
  }),
};

Card.defaultProps = {
  size: 'max',
  theme: {
    cardColor: defaultTheme.cardColor,
    borderRadius: defaultTheme.borderRadius,
  },
};

export default Card;
