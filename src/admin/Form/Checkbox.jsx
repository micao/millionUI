import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

const StyledInputGroup = styled.div`
  position: relative;
  width: 100%;
  padding: .5rem 0 .25rem;
  margin: ${({ marginRight, marginBottom }) => `0 ${margins[marginRight]} ${margins[marginBottom]} 0`};
`;

const StyledInput = styled.input.attrs(() => ({
  type: 'checkbox',
}))`
  position: absolute;
  opacity: 0;
`;

const StyledCheckBox = styled.span`
  position: relative;
  display: inline-block;
  margin-right: .5rem;
  width: 1rem;
  height: 1rem;
  border: 1px solid ${({ theme }) => theme.inputLabelColor};
  border-radius: 4px;
  cursor: pointer;
`;

const StyledCheckboxIcon = styled.i`
  display: ${({ value }) => (value ? 'inline-block' : 'none')};
  position: absolute;
  top: 10px;
  left: 3px;
  font-size: .7rem;
  color: ${({ theme }) => theme.inputTextColor};
`;

const StyledLabel = styled.label`
  position: relative;
  top: -3px;
  display: inline-block;
  font-size: .875rem;
  color: ${({ theme }) => theme.inputTextColor};
  cursor: text;
`;

const Checkbox = ({
  marginBottom,
  marginRight,
  input,
  label,
  theme,
}) => (
  <StyledInputGroup
    marginBottom={marginBottom}
    marginRight={marginRight}
  >
    <StyledInput
      value={input.value}
      {...input}
    />
    <StyledCheckboxIcon
      theme={theme}
      className="fa fa-check"
      value={input.value}
    />
    <StyledCheckBox
      onClick={() => input.onChange(!input.value)}
      theme={theme}
    />
    <StyledLabel
      theme={theme}
      htmlFor={input.name}
    >
      {label}
    </StyledLabel>
  </StyledInputGroup>
);

Checkbox.propTypes = {
  label: PropTypes.string.isRequired,
  input: PropTypes.shape({
    name: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    value: PropTypes.bool.isRequired,
  }).isRequired,
  theme: PropTypes.shape({
    inputLabelColor: PropTypes.string,
    inputTextColor: PropTypes.string,
  }),
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  optOut: PropTypes.bool,
};

Checkbox.defaultProps = {
  marginBottom: 'sm',
  marginRight: 'sm',
  optOut: false,
  theme: {
    inputLabelColor: defaultTheme.inputLabelColor,
    inputTextColor: defaultTheme.inputTextColor,
  },
};

export default Checkbox;
