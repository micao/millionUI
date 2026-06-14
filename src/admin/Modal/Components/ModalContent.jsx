import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { margins } from '../../theme';

const StyledContainer = styled.div`
  flex: 1 1 auto;
  overflow: ${({ scrollable }) => (scrollable ? 'auto' : 'initial')};
  padding: ${({ padding }) => margins[padding]};
`;

const ModalContent = ({ children, padding, scrollable }) => (
  <StyledContainer
    scrollable={scrollable}
    padding={padding}
  >
    {children}
  </StyledContainer>
);

ModalContent.propTypes = {
  padding: PropTypes.oneOf(Object.keys(margins)),
  children: PropTypes.node.isRequired,
  scrollable: PropTypes.bool,
};

ModalContent.defaultProps = {
  padding: 'xl',
  scrollable: false,
};

export default ModalContent;
