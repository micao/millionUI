import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import BodySelect from './Components/BodySelect';
import BodyTextarea from './Components/BodyTextarea';

import icons from '../Icon/icons';

import { margins, font, defaultTheme } from '../theme';

const move = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 50px 50px; }
`;

const animationRule = css`
  ${move} 1.5s linear infinite;
`;

const StyledLoadingStripe = styled.span`
  position: absolute;
  display: inline-block;
  height: 100%;
  width: 100%;
  opacity: .5;
  background-image: linear-gradient(
    -45deg,
    ${({ theme }) => theme.main} 25%,
    transparent 25%,
    transparent 50%,
    ${({ theme }) => theme.main} 50%,
    ${({ theme }) => theme.main} 75%,
    transparent 75%,
    transparent
  );
  background-size: 25px 25px;
  animation: ${animationRule};
`;

const StyledStatus = styled.span`
  display: inline-block;
  margin-right: ${margins.md};
  width: calc(${font.bodyFontSize} - 2px);
  height: calc(${font.bodyFontSize} - 2px);
  border-radius: 50%;
  background-color: ${({ theme, status }) => theme[status]};
  box-shadow: 0 0 5px 0 ${({ theme, status }) => theme[status]}50;
`;

const StyledBody = styled.span`
  position: relative;
  display: inline-block;
  align-self: flex-start;
  word-wrap: break-word;
  word-break: break-all;
  padding-bottom: .25rem;
  margin: 0 ${({ marginRight, marginBottom }) => (`${margins[marginRight]} ${margins[marginBottom]}`)} 0;
  font-size: ${({ size }) => size}px;
  font-weight: ${({ bold }) => (bold ? 600 : 400)};
  border-bottom: 1px  ${({ theme, editable, isEditing }) => (editable && !isEditing ? `dotted ${theme.dividerColorLight}` : 'solid transparent')};
  color: ${({
    light,
    theme,
    color,
    defaultColor,
  }) => {
    if (light) return theme.bodyColorLight;
    if (color && theme[color]) return theme[color];
    if (color && theme[defaultColor]) return theme[defaultColor];
    return theme.bodyColorLight;
  }};
`;

const StyledBodyIcon = styled.i`
  text-align: left;
  color: ${({ theme, iconColor, defaultIconColor }) => {
    if (theme[iconColor]) return theme[iconColor];
    if (theme[defaultIconColor]) return theme[defaultIconColor];
    return theme.bodyColorLight;
}};
`;

const StyledLinkIcon = styled.i`
  position: relative;
  top: -1px;
  margin-left: ${margins.sm};
  font-size: .875rem;
  color: ${({ theme }) => theme.bodyColorLight};
  transition: .2s;
  cursor: pointer;
  opacity: .5;
  &:hover {
    color: ${({ theme }) => theme.main};
    opacity: 1;
  }
`;

const StyledEditableIcon = styled.i`
  position: absolute;
  opacity: ${({ mouseOver, isEditing }) => (mouseOver && !isEditing ? '1' : '0')};
  font-size: .875rem;
  bottom: .45rem;
  margin-left: .5rem;
  cursor: pointer;
  color: ${({ theme }) => theme.bodyColorLight};
`;

const StyledEditableInput = styled.input`
  position: absolute;
  background-color: transparent;
  padding-bottom: .25rem;
  color: ${({ theme }) => theme.bodyColorLight};
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.dividerColor};
  &:focus {
    outline: none;
  }
`;

class Body extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      mouseOver: false,
      isEditing: false,
      formValue: props.text,
      isWaitingForNewProps: false,
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleSubmitError = this.handleSubmitError.bind(this);
    this.handleOnMouseEnter = this.handleOnMouseEnter.bind(this);
    this.handleOnMouseLeave = this.handleOnMouseLeave.bind(this);
    this.handleEscEnterKeyPress = this.handleEscEnterKeyPress.bind(this);
    this.handleInputRef = this.handleInputRef.bind(this);
    this.toggleIsEditing = this.toggleIsEditing.bind(this);
  }

  componentDidUpdate(prevProps) {
    const { text } = this.props;
    if (text !== prevProps.text) {
      this.setState({ isWaitingForNewProps: false });
    }
  }

  handleChange(e) {
    this.setState({
      formValue: e.target.value,
    });
  }

  handleSubmit(formValue) {
    const { handleSubmit } = this.props;
    this.setState({
      formValue,
      isWaitingForNewProps: true,
    });
    handleSubmit(formValue, this.handleSubmitError);
    this.toggleIsEditing();
  }

  handleSubmitError() {
    this.setState({ isWaitingForNewProps: false });
  }

  handleOnMouseEnter() {
    this.setState({
      mouseOver: true,
    });
  }

  handleOnMouseLeave() {
    this.setState({
      mouseOver: false,
    });
  }

  handleEscEnterKeyPress(e) {
    const { text } = this.props;
    const { formValue } = this.state;
    // Submit formValue
    if (e.keyCode === 13 && text !== formValue) {
      this.handleSubmit(formValue);
    }
    // Escape editor
    if (e.keyCode === 27) {
      this.setState({
        formValue: text,
      });
      this.toggleIsEditing();
    }
  }

  toggleIsEditing(e) {
    if (e) e.stopPropagation();
    this.setState(prevState => ({
      isEditing: !prevState.isEditing,
    }), () => {
      const { isEditing } = this.state;
      if (isEditing) document.addEventListener('keydown', this.handleEscEnterKeyPress, false);
      else document.removeEventListener('keydown', this.handleEscEnterKeyPress, false);
    });
  }

  handleInputRef(inputRef) {
    // Ensures input is focused as soon as its ref if available
    // (for some reason that might be related to the way this
    // component is rendered, the ref attribute callback isn't always
    // passed the element ref, so we have to check it's truthy first)
    if (inputRef) {
      inputRef.focus()
    }
  }

  render() {
    const {
      bold,
      color,
      defaultColor,
      light,
      link,
      editable,
      marginBottom,
      marginRight,
      theme,
      size,
      status,
      text,
      icon,
      iconColor,
      defaultIconColor,
      input,
      submitTrad,
      searchTrad,
      selectOptions,
    } = this.props;
    const {
      isEditing,
      formValue,
      mouseOver,
      isWaitingForNewProps,
    } = this.state;

    const renderInputField = () => {
      switch (input) {
        case 'text':
          return (
            <div>
              <StyledEditableInput
                theme={theme}
                value={formValue}
                ref={this.handleInputRef}
                onChange={this.handleChange}
              />
              &nbsp;
            </div>
          );
        case 'textarea':
          return (
            <div>
              <BodyTextarea
                theme={theme}
                value={formValue}
                handleSubmit={this.handleSubmit}
                submitTrad={submitTrad}
              />
              &nbsp;
            </div>
          );
        case 'select':
          return (
            <div>
              <BodySelect
                text={text}
                theme={theme}
                value={formValue}
                searchTrad={searchTrad}
                handleSelect={this.handleSubmit}
                selectOptions={selectOptions}
              />
              &nbsp;
            </div>
          );
        default:
          return (
            <div>
              <StyledEditableInput
                theme={theme}
                value={formValue}
                ref={this.handleInputRef}
                onChange={this.handleChange}
              />
              &nbsp;
            </div>
          );
      }
    };

    return (
      <StyledBody
        color={color}
        defaultColor={defaultColor}
        bold={bold}
        light={light}
        marginBottom={marginBottom}
        marginRight={marginRight}
        theme={theme}
        size={size}
        onMouseEnter={this.handleOnMouseEnter}
        onMouseLeave={this.handleOnMouseLeave}
        editable={editable}
        isEditing={isEditing}
        onClick={() => (
          editable && !isEditing && !isWaitingForNewProps
            ? this.toggleIsEditing()
            : null
        )}
      >
        {
          isWaitingForNewProps
            ? <StyledLoadingStripe theme={theme} />
            : null
        }
        {status ? <StyledStatus status={status} theme={theme} /> : null}
        {icon !== '' ? <StyledBodyIcon iconColor={iconColor} defaultIconColor={defaultIconColor} theme={theme} className={`fa fa-${icons[icon]}`} /> : '' }
        {isEditing
          ? renderInputField()
          : text
        }
        {editable && !isEditing && !isWaitingForNewProps ? <StyledEditableIcon onClick={this.toggleIsEditing} isEditing={isEditing} mouseOver={mouseOver} theme={theme} className="fa fa-pen" /> : null }
        {
          link != null
            ? (
              <StyledLinkIcon
                className={`fa fa-${icons.link}`}
                theme={theme}
                size={size}
                onClick={() => link()}
              />
            )
            : null
        }
      </StyledBody>
    );
  }
}

Body.propTypes = {
  bold: PropTypes.bool,
  color: PropTypes.string,
  defaultColor: PropTypes.string,
  editable: PropTypes.bool,
  input: PropTypes.oneOf(['text', 'textarea', 'select']),
  handleSubmit: PropTypes.func,
  icon: PropTypes.oneOf(['', ...Object.keys(icons)]),
  iconColor: PropTypes.string,
  defaultIconColor: PropTypes.string,
  light: PropTypes.bool,
  link: PropTypes.func,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  selectOptions: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.string,
    label: PropTypes.string,
  })),
  searchTrad: PropTypes.string,
  submitTrad: PropTypes.string,
  size: PropTypes.oneOf([12, 14, 16]),
  status: PropTypes.oneOf([null, 'danger', 'warning', 'success']),
  theme: PropTypes.shape({
    cardColor: PropTypes.string,
    main: PropTypes.string,
    mainDark: PropTypes.string,
    danger: PropTypes.string,
    success: PropTypes.string,
    warning: PropTypes.string,
    bodyColor: PropTypes.string,
    bodyColorLight: PropTypes.string,
    dividerColor: PropTypes.string,
    dividerColorLight: PropTypes.string,
  }),
  text: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array,
    PropTypes.number,
  ]).isRequired,
};

Body.defaultProps = {
  bold: false,
  color: 'bodyColorLight',
  defaultColor: 'bodyColorLight',
  editable: false,
  handleSubmit: value => console.log(value),
  icon: '',
  iconColor: 'bodyColorLight',
  defaultIconColor: 'bodyColorLight',
  input: 'text',
  light: false,
  link: null,
  marginBottom: 'md',
  marginRight: 'md',
  searchTrad: 'Search...',
  selectOptions: [],
  size: 16,
  submitTrad: 'Send',
  status: null,
  theme: {
    cardColor: defaultTheme.cardColor,
    main: defaultTheme.main,
    mainDark: defaultTheme.mainDark,
    danger: defaultTheme.danger,
    success: defaultTheme.success,
    warning: defaultTheme.warning,
    bodyColor: defaultTheme.bodyColor,
    bodyColorLight: defaultTheme.bodyColorLight,
    dividerColor: defaultTheme.dividerColor,
    dividerColorLight: defaultTheme.dividerColorLight,
  },
};

export default Body;
