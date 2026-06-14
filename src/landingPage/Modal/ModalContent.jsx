import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const StyledContainer = styled.div`
  display: flex;
  flex-direction: ${({ direction }) => direction};
  align-items: ${({ align }) => align};
  padding: 2rem;
`;

const ModalContent = ({ children, direction, align }) => (
  <StyledContainer
    direction={direction}
    align={align}
  >
    {children}
  </StyledContainer>
);

ModalContent.propTypes = {
  children: PropTypes.node.isRequired,
  direction: PropTypes.oneOf(['row', 'column']),
  align: PropTypes.oneOf(['flex-start', 'center', 'flex-end']),
};

ModalContent.defaultProps = {
  align: 'center',
  direction: 'column',
};

export default ModalContent;
