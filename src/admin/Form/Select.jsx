import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Error from './components/Error';
import Input from './Input';

import { margins, defaultTheme } from '../theme';

const StyledBackDrop = styled.div`
  display: block;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 5;
  width: 100%;
  height: 100%;
`;

const StyledInputGroup = styled.div`
  position: relative;
  width: 100%;
  z-index: ${({ isFocus }) => (isFocus ? 30 : 10)};
  padding: .5rem 0 .25rem;
  margin: ${({ marginRight, marginBottom }) => `0 ${margins[marginRight]} calc(${margins[marginBottom]} + .25rem) 0`};
  cursor: pointer;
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

StyledInputGroup.displayName = 'StyledInputGroup';

const StyledSearchInputContainer = styled.div`
  position: absolute;
  top: 0px;
  width: 100%;
`;

StyledSearchInputContainer.displayName = 'StyledSearchInputContainer';

const StyledSelectInputIcon = styled.div`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%) ${({ isFocus }) => (isFocus ? 'rotate(-180deg)' : '')};
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  transition: .1s;
  border-top: 6px solid ${({ theme }) => theme.inputPlaceholderColor};
`;

StyledSelectInputIcon.displayName = 'StyledSelectInputIcon';

const StyledSelectInput = styled.select`
  position: absolute;
  display: none;
  opacity: 0;
`;

const StyledLabel = styled.label`
  position: absolute;
  user-select: none;
  font-size: .75em;
  top: -2px;
  transform: translateY(-50%);
  font-size: ${({ value, focus }) => (value.length > 0 || focus ? '.75em' : '1em')};
  top: ${({ value, focus }) => (value.length > 0 || focus ? '-2px' : '50%')};
  transform: translateY(-50%);
  color: ${({ value, theme }) => (value.length > 0 ? theme.inputLabelColor : theme.inputPlaceholderColor)};
  transition: .1s;
  display: block;
  cursor: text;
`;

StyledLabel.displayName = 'StyledLabel';

const StyledSelectValue = styled.div`
  color: ${({ theme }) => theme.inputTextColor};
  height: 20px;
`;

StyledSelectValue.displayName = 'StyledSelectValue';

const StyledSelectOptionsList = styled.ul`
  position: absolute;
  display: ${({ focus }) => (focus ? 'block' : 'none')};
  z-index: 30;
  overflow: auto;
  list-style: none;
  top: 100%;
  width: ${({ listWidth }) => listWidth};
  padding: 0;
  margin: 0;
  max-height: ${({ maxHeight }) => (maxHeight ? `${maxHeight}px` : 'none')};
  background-color: white;
  box-shadow: 1px 1px 3px rgba(0,0,0,.1);
  color: ${({ theme }) => theme.inputTextColor};
`;

StyledSelectOptionsList.displayName = 'StyledSelectOptionsList';

const StyledSelectOptionsItem = styled.li`
  padding: .75rem 1rem;
  cursor: pointer;
  
  &:first-of-type {
    padding-top: 1rem;
  }
  
  &:last-of-type {
    padding-bottom: 1rem;
  }
  
  &:hover {
    background-color: ${({ theme }) => theme.inputSelectBackgroundHover};
  }
`;

StyledSelectOptionsItem.displayName = 'StyledSelectOptionsItem';

const StyledSelectOptionImagePrefix = styled.span.attrs(({ image }) => ({
  style: { backgroundImage: `url(${image})` },
}))`
  display: inline-block;
  position: relative;
  width: 2.25rem;
  height: 1rem;
  top: 2px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: left center;
`;

StyledSelectOptionImagePrefix.displayName = 'StyledSelectOptionImagePrefix';

class Select extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      focus: false,
      searchTerm: '',
    };
    this.handleSelect = this.handleSelect.bind(this);
  }

  toggleFocus() {
    const { focus } = this.state;
    this.setState({
      focus: !focus,
    });
  }

  handleSelect(option, e) {
    e.stopPropagation();
    const { input } = this.props;
    input.onChange(option.value);
    this.setState({ focus: false });
  }

  renderContent() {
    const { focus, searchTerm } = this.state;
    const {
      options,
      input,
      placeholder,
      showValue,
    } = this.props;
    if (focus) {
      return (
        <StyledSearchInputContainer>
          <Input
            input={{ name: 'input', value: searchTerm }}
            onChangeHandler={value => this.setState({ searchTerm: value })}
            placeholder={placeholder}
            icon="search"
            italic
          />
        </StyledSearchInputContainer>
      );
    }
    if (input.value.length > 0) {
      const valuePosition = options
        .map(option => option.value.toLowerCase())
        .indexOf(input.value.toLowerCase());
      if (valuePosition !== -1 && options[valuePosition]) {
        return (
          <React.Fragment>
            {
              showValue
                ? input.value
                : options[valuePosition].label
            }
          </React.Fragment>
        );
      }
    }
    return null;
  }

  render() {
    const {
      listWidth,
      marginRight,
      marginBottom,
      maxHeight,
      theme,
      imagePrefix,
      input,
      label,
      options,
      meta,
    } = this.props;
    const { focus, searchTerm } = this.state;

    return (
      <React.Fragment>
        { focus ? <StyledBackDrop onClick={() => this.setState({ focus: false })} /> : null }
        <StyledInputGroup
          marginBottom={marginBottom}
          marginRight={marginRight}
          isFocus={focus}
          theme={theme}
          onClick={() => this.setState({ focus: true })}
          data-test={this.props["data-test"]}
        >
          <StyledSelectInputIcon
            theme={theme}
            isFocus={focus}
          />
          <StyledLabel
            focus={focus}
            value={input.value}
            theme={theme}
          >
            {label}
          </StyledLabel>
          <StyledSelectInput
            {...input}
          >
            {
              options
                .map(option => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))
            }
          </StyledSelectInput>
          <StyledSelectValue
            theme={theme}
          >
            {this.renderContent()}
          </StyledSelectValue>
          <StyledSelectOptionsList
            theme={theme}
            focus={focus}
            listWidth={listWidth}
            maxHeight={maxHeight}
          >
            {
              options
                .filter(option => option.label.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(option => (
                  <StyledSelectOptionsItem
                    key={option.value}
                    theme={theme}
                    onClick={e => this.handleSelect(option, e)}
                    data-test={`${this.props["data-test"]}-${option.value}`}
                  >
                    {imagePrefix && <StyledSelectOptionImagePrefix image={option.prefixImage} />}
                    {option.label}
                  </StyledSelectOptionsItem>
                ))
            }
          </StyledSelectOptionsList>
          {meta && meta.error && meta.touched ? <Error message={meta.error} rightPos={20} /> : null}
        </StyledInputGroup>
      </React.Fragment>
    );
  }
}

Select.propTypes = {
  imagePrefix: PropTypes.bool,
  input: PropTypes.shape({
    onChange: PropTypes.func.isRequired,
    value: PropTypes.string.isRequired,
  }).isRequired,
  label: PropTypes.string.isRequired,
  listWidth: PropTypes.string,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  maxHeight: PropTypes.number,
  meta: PropTypes.shape({
    error: PropTypes.string,
    touched: PropTypes.bool,
  }),
  options: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })).isRequired,
  placeholder: PropTypes.string,
  showValue: PropTypes.bool,
  theme: PropTypes.shape({
    inputTextColor: PropTypes.string,
    inputBottomlineColor: PropTypes.string,
    inputBottomlineFocusColor: PropTypes.string,
    inputSelectBackgroundHover: PropTypes.string,
    inputPlaceholderColor: PropTypes.string,
    inputLabelColor: PropTypes.string,
  }),
};

Select.defaultProps = {
  imagePrefix: false,
  listWidth: '100%',
  marginBottom: 'lg',
  marginRight: 'md',
  maxHeight: 0,
  meta: {
    error: '',
    touched: false,
  },
  placeholder: 'Search...',
  showValue: false,
  theme: {
    inputTextColor: defaultTheme.inputTextColor,
    inputBottomlineColor: defaultTheme.inputBottomlineColor,
    inputBottomlineFocusColor: defaultTheme.inputBottomlineFocusColor,
    inputSelectBackgroundHover: defaultTheme.inputSelectBackgroundHover,
    inputPlaceholderColor: defaultTheme.inputPlaceholderColor,
    inputLabelColor: defaultTheme.inputLabelColor,
  },
};

export default Select;
