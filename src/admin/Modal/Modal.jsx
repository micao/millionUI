import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import { card, defaultTheme } from '../theme';

const modalPop = keyframes`
  from { transform: translate(-50%, -30%); opacity: 0; }
  to { transform: translate(-50%, -50%); opacity: 1; }
`;

const animationRule = css`
  ${modalPop} .2s;
`;

const StyledModalContainer = styled.div`
  position: fixed;
  display: flex;
  flex-direction: column;
  z-index: 999999;
  height: ${({ height }) => (height !== '0' ? `${height}` : 'auto')};
  min-height: ${({ minHeight }) => minHeight};
  max-height: ${({ maxHeight }) => maxHeight};
  width: ${({ width }) => width};
  min-width: ${({ minWidth }) => minWidth};
  max-width: ${({ maxWidth }) => maxWidth};
  top: 50%;
  left: 50%;
  border-radius: ${card.borderRadius};
  background-color: ${({ theme }) => theme.cardColor};
  animation: ${animationRule};
  animation-fill-mode: forwards;
  box-shadow: 1px 1px 15px 5px rgba(0,0,0,.1);
`;

const StyledModalBackground = styled.div`
  display: block;
  position: fixed;
  z-index: 9999;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;
  background-color: rgba(0,0,0,.60);
`;

class Modal extends PureComponent {
  componentDidMount() {
    document.body.style.overflow = 'hidden';
  }

  componentWillUnmount() {
    document.body.style.overflow = 'visible';
  }

  render() {
    const {
      height,
      minHeight,
      maxHeight,
      width,
      minWidth,
      maxWidth,
      theme,
      children,
    } = this.props;
    return (
      <StyledModalBackground>
        <StyledModalContainer
          height={height}
          minHeight={minHeight}
          maxHeight={maxHeight}
          width={width}
          minWidth={minWidth}
          maxWidth={maxWidth}
          theme={theme}
        >
          {children}
        </StyledModalContainer>
      </StyledModalBackground>
    );
  }
}

Modal.propTypes = {
  children: PropTypes.node.isRequired,
  height: PropTypes.string,
  minHeight: PropTypes.string,
  maxHeight: PropTypes.string,
  width: PropTypes.string,
  minWidth: PropTypes.string,
  maxWidth: PropTypes.string,
  theme: PropTypes.shape({
    cardColor: PropTypes.string,
  }),
};

Modal.defaultProps = {
  height: '0',
  minHeight: '300px',
  maxHeight: 'none',
  width: '300px',
  minWidth: 'none',
  maxWidth: 'none',
  theme: {
    cardColor: defaultTheme.cardColor,
  },
};

export default Modal;
