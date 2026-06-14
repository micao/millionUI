import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

const StyledWrapper = styled.div``;

const StyledWrapperLabel = styled.label`
  user-select: none;
  font-size: .75em;
  margin-bottom: 1px;
  top: -2px;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.inputLabelColor};
  transition: .1s;
  display: block;
  cursor: text;
`;

const StyledRadioWrapper = styled.div`
  display: flex;
  overflow: hidden;
  margin: ${({ marginBottom, marginRight }) => `0 ${margins[marginRight]} ${margins[marginBottom]} 0`};
  flex-direction: ${({ direction }) => direction};
  align-items: ${({ direction }) => (direction === 'row' ? 'center' : 'initial')};
`;

const StyledRadio = styled.input.attrs(() => ({ type: 'radio' }))`
  width: 0.1px;
  height: 0.1px;
  opacity: 0;
  overflow: hidden;
  position: absolute;
  zIndex: -1;
`;

const StyledRadioBullet = styled.div`
  display: inline-block;
  margin-right: ${margins.md};
  position: relative;
  width: 16px;
  height: 16px;
  background-color: white;
  border: 1px solid ${({ theme }) => theme.inputLabelColor};
  border-radius: 2rem;
  cursor: pointer;
`;

const pop = keyframes`
  from { opacity: 0; transform: scale(.5) translate(-50%, -50%) }
  to { opacity: 1; transform: scale(1) translate(-50%, -50%) }
`;

const animationRule = css`
  ${pop} .1s;
`;

const StyledRadioBulletCheck = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: 0% 0%;
  width: 8px;
  height: 8px;
  border-radius: 2rem;
  animation: ${animationRule};
  animation-fill-mode: forwards;
  background-color: ${({ theme }) => theme.main};
`;

const StyledInputGroup = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: ${margins.md};
`;

const StyledLabel = styled.label`
  margin-right: ${margins.lg};
  color: ${({ theme }) => theme.inputTextColor};
`;

class Radio extends PureComponent {
  constructor(props) {
    super(props);
    this.updateValue = this.updateValue.bind(this);
  }

  updateValue(value) {
    const { input } = this.props;
    input.onChange(value);
  }

  render() {
    const {
      direction,
      theme,
      options,
      label,
      marginBottom,
      marginRight,
      name,
      input: { value },
    } = this.props;
    return (
      <StyledWrapper>
        <StyledWrapperLabel
          theme={theme}
        >
          {label}
        </StyledWrapperLabel>
        <StyledRadioWrapper
          direction={direction}
          marginBottom={marginBottom}
          marginRight={marginRight}
        >
          {options.map(option => (
            <StyledInputGroup key={option.value}>
              <StyledRadio
                name={name}
                value={option.value}
                checked={option.value === value}
                onChange={e => this.updateValue(e.target.value)}
              />
              <StyledRadioBullet
                theme={theme}
                onClick={() => this.updateValue(option.value)}
              >
                {value === option.value
                  ? <StyledRadioBulletCheck theme={theme} />
                  : null
                }
              </StyledRadioBullet>
              <StyledLabel
                theme={theme}
                htmlFor={option.value}
              >
                {option.label}
              </StyledLabel>
            </StyledInputGroup>
          ))}
        </StyledRadioWrapper>
      </StyledWrapper>
    );
  }
}

Radio.propTypes = {
  direction: PropTypes.oneOf(['row', 'column']),
  options: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.string,
    label: PropTypes.string,
  })).isRequired,
  label: PropTypes.string,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  name: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    inputTextColor: PropTypes.string,
    inputLabelColor: PropTypes.string,
    main: PropTypes.string,
  }),
  input: PropTypes.shape({
    onChange: PropTypes.func.isRequired,
    value: PropTypes.string,
  }).isRequired,
};

Radio.defaultProps = {
  direction: 'row',
  label: 'Label',
  marginBottom: 'md',
  marginRight: 'md',
  theme: {
    inputTextColor: defaultTheme.inputTextColor,
    inputLabelColor: defaultTheme.inputLabelColor,
    main: defaultTheme.main,
  },
};

export default Radio;
