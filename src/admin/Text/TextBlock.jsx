import React from "react";
import PropTypes from 'prop-types';
import styled from "styled-components";
import { margins } from '../theme';

const StyledBody = styled.div`
  position: relative;
  display: inline-block;
  align-self: flex-start;
  word-break: break-word;
  padding-bottom: .25rem;
  margin: 0 ${({ marginRight, marginBottom }) => (`${margins[marginRight]} ${margins[marginBottom]}`)} 0;
  font-size: ${({ size }) => size}px;
  font-weight: ${({ bold }) => (bold ? 600 : 400)};
  color: ${({ light, theme }) => (light ? theme.bodyColorLight : theme.bodyColor)};
  text-align: ${({ center }) => (center ? 'center' : 'initial')};
`;

const TextBlock = props =>
  <StyledBody
    theme={props.theme}
    light={props.light}
    marginBottom={props.marginBottom}
    marginRight={props.marginRight}
    bold={props.bold}
    center={props.center}
    size={props.size}
  >
    {props.text}
  </StyledBody>

TextBlock.propTypes = {
  text: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    bodyColor: PropTypes.string,
    bodyColorLight: PropTypes.string
  }).isRequired,
  bold: PropTypes.bool,
  center: PropTypes.bool,
  light: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  size: PropTypes.oneOf([12, 14, 16]),
};

TextBlock.defaultProps = {
  light: false,
  marginBottom: "md",
  marginRight: "md",
  bold: false,
  center: false,
  size: 16
};

export default TextBlock;