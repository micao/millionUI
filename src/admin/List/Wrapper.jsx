import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme, margins } from '../theme';

const StyledWrapper = styled.div`
  padding: ${margins.md};
  max-height: ${({ maxHeight }) => maxHeight}px;
  overflow: ${({ scrollable }) => (scrollable ? 'auto' : 'initial')};
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  border: 1px solid ${({ theme }) => theme.dividerColorLight};
  border-radius: 4px;
`;

const Wrapper = ({
  children,
  scrollable,
  theme,
  marginBottom,
  maxHeight,
}) => (
  <StyledWrapper
    scrollable={scrollable}
    theme={theme}
    marginBottom={marginBottom}
    maxHeight={maxHeight}
  >
    {children}
  </StyledWrapper>
);

Wrapper.propTypes = {
  children: PropTypes.node.isRequired,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  maxHeight: PropTypes.number,
  scrollable: PropTypes.bool,
  theme: PropTypes.shape({
    dividerColorLight: PropTypes.string,
  }),
};

Wrapper.defaultProps = {
  marginBottom: 'md',
  maxHeight: 200,
  scrollable: false,
  theme: {
    dividerColorLight: defaultTheme.dividerColorLight,
  },
};

export default Wrapper;
