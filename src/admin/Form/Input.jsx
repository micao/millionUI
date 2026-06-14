import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Error from './components/Error';

import icons from '../Icon/icons';

import { margins, defaultTheme } from '../theme';

const StyledInputGroup = styled.div`
  display: flex;
  position: relative;
  width: 100%;
  max-width: ${({ maxWidth }) => maxWidth};
  padding: .5rem 0 .25rem;
  margin: ${({ marginRight, marginBottom }) => `0 ${margins[marginRight]} calc(${margins[marginBottom]} + .25rem) 0`};
  &::after {
    position: absolute;
    left: 0;
    bottom: 0;
    content: '';
    width: 100%;
    height: 1px;
    transition: .2s;
    background-color: ${({ isFocus, theme }) => (isFocus ? theme.inputBottomlineFocusColor : theme.inputBottomlineColor)};
  }
`;

const StyledIcon = styled.i`
  position: absolute;
  transform: translateY(2px);
  color: ${({ theme }) => theme.inputIconColor};
`;

StyledIcon.displayName = 'icon';

const StyledInput = styled.input.attrs(() => ({
  autoComplete: 'off',
}))`
  font-size: 1em;
  z-index: 9;
  background: none;
  border: none;
  width: 100%;
  font-size: ${({ size }) => size}rem;
  text-align: ${({ align }) => align};
  padding-left: ${({ icon }) => (icon !== '' ? '1.5rem' : '')};
  color: ${({ theme }) => theme.inputTextColor};
  &:focus {
    outline: none;
  }
  &::placeholder {
    color: ${({ theme }) => theme.inputPlaceholderColor};
    font-style: ${({ italic }) => (italic ? 'oblique' : '')};
  }
`;

StyledInput.displayName = 'styledInput';

const StyledInputWrapper = styled.div`
  flex: 1 1 auto;
`;

const StyledLabel = styled.label`
  position: absolute;
  user-select: none;
  font-size: ${({ value, focus }) => ((value.length > 0 || focus) ? '.75em' : '1em')};
  top: ${({ value, focus }) => ((value.length > 0 || focus) ? '-2px' : '50%')};
  transform: translateY(-50%);
  color: ${({ value, theme, focus }) => ((value.length > 0 || focus) ? theme.inputLabelColor : theme.inputPlaceholderColor)};
  transition: .1s;
  display: block;
  cursor: text;
`;

StyledLabel.displayName = 'label';

const StyledPostfix = styled.span`
  position: relative;
  margin-top: 3px;
  margin-left: ${margins.md};
  font-size: ${({ size }) => size}rem;
  color: ${({ theme }) => theme.inputTextColor};
`;

StyledPostfix.displayName = 'postfix';

class Input extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      focus: false,
      value: '',
    };
  }

  onFocusHandler() {
    const { onFocusHandler } = this.props;
    if (onFocusHandler) onFocusHandler();
    this.setState({
      focus: true,
    });
  }

  onBlurHandler() {
    const { onBlurHandler } = this.props;
    if (onBlurHandler) onBlurHandler();
    this.setState({
      focus: false,
    });
  }

  onChangeHandler(e) {
    const { onChangeHandler } = this.props;
    const { value } = e.target;
    this.setState({ value });
    if (onChangeHandler) onChangeHandler(value);
  }

  render() {
    const {
      marginBottom,
      marginRight,
      maxWidth,
      meta,
      theme,
      align,
      input,
      icon,
      italic,
      size,
      type,
      label,
      placeholder,
      postfix,
      prefix,
      name,
      autoComplete
    } = this.props;
    const {
      focus,
      value,
    } = this.state;
    return (
      <StyledInputGroup
        marginBottom={marginBottom}
        marginRight={marginRight}
        maxWidth={maxWidth}
        isFocus={meta ? meta.active : focus}
        theme={theme}
      >
        { prefix }
        {icon !== ''
          ? (
            <StyledIcon
              theme={theme}
              className={`fa fa-${icons[icon]}`}
            />
          )
          : null
        }
        <StyledInputWrapper>
          <StyledInput
            align={align}
            id={input ? input.name : name}
            name={input ? input.name : name}
            onChange={e => this.onChangeHandler(e)}
            icon={icon}
            italic={italic}
            size={size}
            theme={theme}
            type={type}
            value={input ? input.value : value}
            placeholder={label.length === 0 ? placeholder : ''}
            autoComplete={autoComplete}
            data-test={this.props["data-test"]}
            onFocus={() => this.onFocusHandler()}
            onBlur={() => this.onBlurHandler()}
            {...input}
          />
        </StyledInputWrapper>
        {meta && meta.error && meta.touched ? <Error message={meta.error} /> : null}
        {label.length > 0
          ? (
            <StyledLabel
              htmlFor={input ? input.name : name}
              theme={theme}
              value={input ? input.value : value}
              focus={focus}
            >
              {label}
            </StyledLabel>
          )
          : null}
        {postfix
          ? (
            <StyledPostfix theme={theme} size={size}>
              {postfix}
            </StyledPostfix>
          )
          : null
        }
      </StyledInputGroup>
    );
  }
}

Input.propTypes = {
  align: PropTypes.oneOf(['left', 'center', 'right']),
  label: PropTypes.string,
  onChangeHandler: PropTypes.func,
  onFocusHandler: PropTypes.func,
  onBlurHandler: PropTypes.func,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  maxWidth: PropTypes.oneOf(['none', '150px', '250px']),
  meta: PropTypes.shape({
    error: PropTypes.string,
    touched: PropTypes.bool,
  }),
  name: PropTypes.string,
  placeholder: PropTypes.string,
  postfix: PropTypes.string,
  prefix: PropTypes.node,
  input: PropTypes.shape({
    name: PropTypes.string,
    value: PropTypes.string,
  }),
  icon: PropTypes.oneOf(['', ...Object.keys(icons)]),
  italic: PropTypes.bool,
  size: PropTypes.oneOf([1, 1.5, 2]),
  autoComplete: PropTypes.string,
  theme: PropTypes.shape({
    inputBottomlineColor: PropTypes.string,
    inputBottomlineFocusColor: PropTypes.string,
    inputIconColor: PropTypes.string,
    inputLabelColor: PropTypes.string,
    inputPlaceholderColor: PropTypes.string,
    inputTextColor: PropTypes.string,
  }),
  type: PropTypes.oneOf(['text', 'password', 'number', 'email']),
};

Input.defaultProps = {
  align: 'left',
  label: '',
  marginBottom: 'md',
  marginRight: 'md',
  maxWidth: 'none',
  meta: {
    error: '',
    touched: false,
  },
  name: 'input',
  onFocusHandler: undefined,
  onBlurHandler: undefined,
  onChangeHandler: undefined,
  placeholder: '',
  prefix: undefined,
  postfix: null,
  input: null,
  icon: '',
  italic: false,
  size: 1,
  type: 'text',
  autoComplete: null,
  theme: {
    inputBottomlineColor: defaultTheme.inputBottomlineColor,
    inputBottomlineFocusColor: defaultTheme.inputBottomlineFocusColor,
    inputIconColor: defaultTheme.inputIconColor,
    inputLabelColor: defaultTheme.inputLabelColor,
    inputPlaceholderColor: defaultTheme.inputPlaceholderColor,
    inputTextColor: defaultTheme.inputTextColor,
  },
};

export default Input;
