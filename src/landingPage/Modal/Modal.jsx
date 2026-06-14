import React, { Fragment } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';
import disableBodyScroll from '../hooks/disableBodyScroll';

const StyledBackdrop = styled.div`
  position: fixed;
  z-index: 100;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: rgba(0,0,0,.5);
`;
const StyledModal = styled.div`
  position: fixed;
  z-index: 101;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: ${({ height }) => (height || 'auto')};
  width: ${({ width }) => (width || 'auto')};
  max-height: ${({ maxHeight }) => (maxHeight || 'none')};
  max-width: ${({ maxWidth }) => (maxWidth || 'none')};
  background-color: white;
  border-radius: ${theme.components.modal.borderRadius};
  box-shadow: ${theme.components.modal.shadow};
`;

const StyledModalCloseButton = styled.div`
  display: flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  height: 1.75rem;
  width: 1.75rem;
  right: 0;
  margin: .5rem .5rem 0 0;
  cursor: pointer;
  
  &:hover {
    i {
      color: ${theme.colors.solid.lightGrey};
    }
  }
  
`;
const StyledModalCloseButtonIcon = styled.i`
  font-size: 1.25rem;
  transition: .2s;
  color: ${theme.colors.solid.veryLightGrey};
`;

const Modal = ({
  closeModal,
  height,
  width,
  maxHeight,
  maxWidth,
  children,
}) => {
  disableBodyScroll();
  return (
    <Fragment>
      <StyledBackdrop onClick={closeModal} />
      <StyledModal
        height={height}
        width={width}
        maxHeight={maxHeight}
        maxWidth={maxWidth}
      >
        <StyledModalCloseButton onClick={closeModal}>
          <StyledModalCloseButtonIcon className="fa fa-times" />
        </StyledModalCloseButton>
        {children}
      </StyledModal>
    </Fragment>
  );
};

Modal.propTypes = {
  children: PropTypes.node.isRequired,
  closeModal: PropTypes.func.isRequired,
  height: PropTypes.string,
  width: PropTypes.string,
  maxHeight: PropTypes.string,
  maxWidth: PropTypes.string,
};

Modal.defaultProps = {
  height: undefined,
  width: undefined,
  maxHeight: undefined,
  maxWidth: undefined,
};

export default Modal;
