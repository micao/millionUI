/* eslint import/no-cycle: off */

import styled, { keyframes, css } from 'styled-components';
import { margins } from '../theme';
import { buttonsColors, buttonsParts } from './Button';

const move = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 50px 50px; }
`;

const moveAnimationRules = css`
  ${move} 1.5s linear infinite;
`;

const getColors = theme => buttonsColors.reduce((colorsAcc, color) => ({
  ...colorsAcc,
  [color]: {
    ...buttonsParts.reduce((partsAcc, part) => ({
      ...partsAcc,
      [part]: theme[`button${color}${part}Color`],
    }), {}),
  },
}), {});

export const StyledContainer = styled.div`
  position: relative;
`;

export const StyledLoadingStripe = styled.span`
  position: absolute;
  display: inline-block;
  height: 100%;
  width: 100%;
  opacity: .2;
  background-image: linear-gradient(
    -45deg,
    ${({ theme, timer, color }) => (timer ? theme.buttonConfirmColor : getColors(theme)[color].Border)} 25%,
    transparent 25%,
    transparent 50%,
    ${({ theme, timer, color }) => (timer ? theme.buttonConfirmColor : getColors(theme)[color].Border)} 50%,
    ${({ theme, timer, color }) => (timer ? theme.buttonConfirmColor : getColors(theme)[color].Border)} 75%,
    transparent 75%,
    transparent
  );
  background-size: 25px 25px;
  animation: ${moveAnimationRules};
`;

export const StyledButtonWrapper = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  align-self: ${({ align }) => (align === 'center' ? 'center' : `flex-${align}`)};
  margin: 0 ${({ align, marginRight }) => (align === 'start' ? margins[marginRight] : 0)} ${({ marginBottom }) => (margins[marginBottom])} 0;
  border: 1px solid ${({ color, timer, theme }) => (
    timer ? theme.buttonConfirmColor : getColors(theme)[color].Border
  )};
  background-color: ${({ isWaitingForConfirmation, theme, color }) => (
    isWaitingForConfirmation ? theme.buttonConfirmColor : getColors(theme)[color].Background
  )};
  border-radius: ${({ theme }) => theme.buttonBorderRadius};
  transition: .2s;
  opacity: ${({ disabled }) => (disabled ? '.5' : '1')};
  &:not(.disabled):hover {
  border-color: ${({
    isWaitingForConfirmation,
    theme,
    timer,
    color,
  }) => {
    if (isWaitingForConfirmation) return theme.buttonConfirmColorHover;
    if (timer) return theme.buttonConfirmColor;
    return getColors(theme)[color].BorderHover;
  }};
  background-color: ${({
    isWaitingForConfirmation,
    theme,
    timer,
    color,
  }) => {
    if (isWaitingForConfirmation) return theme.buttonConfirmColorHover;
    if (timer) return theme.buttonConfirmColor;
    return getColors(theme)[color].BackgroundHover;
  }};
    box-shadow: 0px 0px 3px 1px rgba(0,0,0,.1);
    button { color: ${({ theme, timer, color }) => (timer ? theme.buttonConfirmTextColorHover : getColors(theme)[color].TitleHover)}; }
  }
  &:not(.disabled)::after {
    content: '';
    position: absolute;
    bottom: 0px;
    left: 0px;
    width: ${({ isWaitingForConfirmation }) => (isWaitingForConfirmation ? '100%' : '0px')};
    height: ${({ theme }) => theme.buttonConfirmTimerHeight};
    background-color: ${({ theme }) => theme.buttonConfirmTimerColor};
    transition: ${({ isWaitingForConfirmation }) => (isWaitingForConfirmation ? '4.8s linear' : '0s')};
  }
`;

export const StyledButton = styled.button`
  position: relative;
  padding: ${({ icon }) => (icon !== '' ? '.35em .9em .35em .6em' : '.35em .9em')};
  margin: 0;
  border: 0;
  background-color: transparent;
  font-size: .875em;
  &:not(.disabled) {
    cursor: pointer;
  }
  color: ${({
    timer,
    theme,
    isWaitingForConfirmation,
    color,
  }) => {
    if (isWaitingForConfirmation) return theme.buttonConfirmTextColorHover;
    if (timer) return theme.buttonConfirmColor;
    return getColors(theme)[color].Title;
  }};
  &:focus {
    outline: none;
  }
  i {
    margin-right: .35em;
    font-size: .875em;
  }
`;

StyledButton.displayName = 'StyledButton';
