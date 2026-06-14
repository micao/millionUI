/* eslint import/no-cycle: off */

import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import { margins } from '../../theme';
import Button from '../Button';
import LoadingSection from '../../Loading/LoadingSection';

const SlideUp = keyframes`
  0% { transform: translate(-50%, 10%)}
  100% { transform: translate(-50%, 0%)}
`;

const slideUpRules = css`
  ${SlideUp} .2s;
`;

const StyledLoadingContainer = styled.div`
  display: ${({ isLoading }) => (isLoading ? 'block' : 'none')};
  position: absolute;
  border-radius: 4px;
  z-index: 30;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: ${({ theme }) => theme.buttonConfirmationBoxBackground};
`;

const StyledContainerArrow = styled.div`
  position: absolute;
  background-color: ${({ theme }) => theme.buttonConfirmationBoxBackground};
  width: 12px;
  height: 12px;
  bottom: -5px;
  left: 50%;
  border-radius: 2px;
  transform: translateX(-50%) rotate(45deg);
  box-shadow: 3px 3px 7px rgba(0,0,0,.07);
`;

const StyledButtonConfirmationBox = styled.div`
  z-index: 100;
  position: absolute;
  left: calc(50% + 1px);
  transform: translateX(-50%);
  bottom: calc(100% + ${margins.lg});
  border-radius: 4px;
  padding: ${margins.xl} ${margins.xxl};
  background-color: ${({ theme }) => theme.buttonConfirmationBoxBackground};
  box-shadow: 0 2px 8px rgba(0,0,0,.15);
  animation: ${slideUpRules};
  animation-fill-mode: forwards;
`;

const StyledTitleContainer = styled.div`
  text-align: center;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: ${margins.lg};
  color: ${({ theme }) => theme.buttonConfirmationBoxTitle}
`;

const StyledButtonsContainer = styled.div`
  display: flex;
`;

class ButtonConfirmation extends PureComponent {
  render() {
    const {
      cancel,
      isLoading,
      success,
      theme,
      title,
      no,
      yes,
    } = this.props;
    return (
      <StyledButtonConfirmationBox
        theme={theme}
      >
        <StyledLoadingContainer isLoading={isLoading} theme={theme}>
          <LoadingSection
            size={3}
            color={theme.buttonConfirmationBoxLoader}
          />
        </StyledLoadingContainer>
        <StyledTitleContainer
          theme={theme}
        >
          {title}
        </StyledTitleContainer>
        <StyledButtonsContainer>
          <Button
            title={no}
            marginBottom={null}
            color="Cancel"
            clickHandler={cancel}
            theme={theme}
          />
          <Button
            title={yes}
            marginRight={null}
            marginBottom={null}
            color="Success"
            clickHandler={success}
            theme={theme}
          />
        </StyledButtonsContainer>
        <StyledContainerArrow
          theme={theme}
        />
      </StyledButtonConfirmationBox>
    );
  }
}

ButtonConfirmation.propTypes = {
  cancel: PropTypes.func.isRequired,
  success: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  theme: PropTypes.shape({
    buttonConfirmationBoxTitle: PropTypes.string,
    buttonConfirmationBoxBackground: PropTypes.string,
  }).isRequired,
  title: PropTypes.string.isRequired,
  yes: PropTypes.string.isRequired,
  no: PropTypes.string.isRequired,
};

ButtonConfirmation.defaultProps = {
  isLoading: false,
};

export default ButtonConfirmation;
