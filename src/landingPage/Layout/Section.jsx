import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledSection = styled.section`
  position: relative;
  padding: ${({ paddingBottom, paddingTop }) => `${paddingTop}px 0 ${paddingBottom}px`};
  background-color: ${({ color }) => theme.colors[color]};
  min-height: ${({ minHeight }) => minHeight};
  ${({ gradient, color }) => {
    if (gradient) return theme.colors.gradient[gradient];
    if (color) return theme.colors.solid[color];
    return '';
  }};

  @media (max-width: ${theme.breakpoints.md}) {
    min-height: auto;
    padding: ${({ smPaddingTop, smPaddingBottom }) => `${smPaddingTop}px 0 ${smPaddingBottom}px`};
  }
`;

const Section = ({
  gradient,
  getRefElement,
  color,
  overflowHidden,
  paddingBottom,
  paddingTop,
  smPaddingBottom,
  smPaddingTop,
  minHeight,
  children,
}) => (
  <StyledSection
    ref={el => getRefElement(el)}
    gradient={gradient}
    color={color}
    overflowHidden={overflowHidden}
    paddingBottom={paddingBottom}
    paddingTop={paddingTop}
    smPaddingBottom={smPaddingBottom}
    smPaddingTop={smPaddingTop}
    minHeight={minHeight}
  >
    {children}
  </StyledSection>
);

Section.propTypes = {
  children: PropTypes.node.isRequired,
  color: PropTypes.oneOf([...Object.keys(theme.colors.solid), 'white']),
  gradient: PropTypes.oneOf(Object.keys(theme.colors.gradient)),
  getRefElement: PropTypes.func,
  overflowHidden: PropTypes.bool,
  paddingBottom: PropTypes.number,
  paddingTop: PropTypes.number,
  smPaddingBottom: PropTypes.number,
  smPaddingTop: PropTypes.number,
  minHeight: PropTypes.string,
};

Section.defaultProps = {
  color: 'white',
  getRefElement: () => null,
  gradient: null,
  overflowHidden: false,
  paddingBottom: 50,
  paddingTop: 50,
  smPaddingBottom: 75,
  smPaddingTop: 75,
  minHeight: 'auto',
};

export default Section;
