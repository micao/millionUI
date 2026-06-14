import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

const getColor = theme => ({
  default: {
    background: 'transparent',
    border: theme.dividerColor,
    text: theme.headingColor,
  },
  lightBackground: {
    background: theme.dividerColorLight,
    border: theme.dividerColorLight,
    text: theme.headingColor,
  },
});

const StyledTextArea = styled.textarea.attrs(({ rows }) => ({ rows }))`
  padding: .5rem;
  margin: ${({ marginRight, marginBottom }) => `0 ${margins[marginRight]} ${margins[marginBottom]} 0`};
  border-radius: 4px;
  border: 1px solid ${({ theme, color }) => (getColor(theme)[color].border)};
  background-color: ${({ theme, color }) => (getColor(theme)[color].background)};
  resize: none;
  color: ${({ theme, color }) => (getColor(theme)[color].text)};
  &:focus {
    outline: none;
  }
`;

const TextArea = ({
  input,
  rows,
  theme,
  marginBottom,
  marginRight,
  color,
}) => (
  <StyledTextArea
    name={input.name}
    value={input.value}
    marginBottom={marginBottom}
    marginRight={marginRight}
    rows={rows}
    theme={theme}
    color={color}
    {...input}
  />
);

TextArea.propTypes = {
  input: PropTypes.shape({
    name: PropTypes.string,
    value: PropTypes.string,
  }),
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  rows: PropTypes.oneOf(['3', '5', '7', '9', '10']),
  color: PropTypes.oneOf(['default', 'lightBackground']),
  theme: PropTypes.shape({
    dividerColor: PropTypes.string,
    dividerColorLight: PropTypes.string,
    headingColor: PropTypes.string,
    inputTextColor: PropTypes.string,
  }),
};

TextArea.defaultProps = {
  input: null,
  marginBottom: 'md',
  marginRight: 'md',
  rows: '5',
  color: 'default',
  theme: {
    dividerColor: defaultTheme.dividerColor,
    dividerColorLight: defaultTheme.dividerColorLight,
    headingColor: defaultTheme.headingColor,
    inputTextColor: defaultTheme.inputTextColor,
  },
};

export default TextArea;
