import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../theme';

import Input from './Input';

const StyledSearchWithSuggestions = styled.div`
  position: relative;
`;

const StyledDropBack = styled.div`
  display: block;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
`;

const StyledDropdownList = styled.ul`
  position: absolute;
  top: 100%;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  max-height: 250px;
  overflow: auto;
  border-color: ${({ theme }) => theme.inputBottomlineColor};
  border-width: 0 1px 1px 1px;
  border-style: solid;
  border-radius: 0 0 4px 4px;
`;

const StyledDropdownItem = styled.li`
  padding: .75rem;
  margin: 0;
  background-color: white;
  transition: .1s;
  cursor: pointer;
  user-select: none;

  &:not(:last-of-type) {
    border-bottom: 1px solid ${({ theme }) => theme.inputBottomlineColor};
  }

  &:hover {
    border-color: ${({ theme }) => theme.dropDownMenuColor};
    background-color: ${({ theme }) => theme.dropDownMenuColor};
    color: ${({ theme }) => theme.dropDownMenuTextColor};
  }
 
`;

class SearchWithSuggestions extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isDropDownOpen: false,
    };
    this.handleSelect = this.handleSelect.bind(this);
    this.handleDropDownOpen = this.handleDropDownOpen.bind(this);
    this.handleOnDropblackClick = this.handleOnDropblackClick.bind(this);
  }

  handleOnDropblackClick() {
    this.setState({ isDropDownOpen: false });
  }

  handleSelect(result) {
    this.setState(prevState => ({ isDropDownOpen: !prevState.isDropDownOpen }));
    result.action();
  }

  handleDropDownOpen(isFocus) {
    const { results } = this.props;
    if (isFocus && results.length > 0) this.setState({ isDropDownOpen: true });
  }

  render() {
    const {
      theme,
      results,
      changeHandler,
      placeholder,
    } = this.props;
    const { isDropDownOpen } = this.state;

    return (
      <StyledSearchWithSuggestions>
        {isDropDownOpen ? <StyledDropBack onClick={this.handleOnDropblackClick} /> : null}
        <Input
          name="search"
          icon="search"
          placeholder={placeholder}
          marginBottom="sm"
          italic
          onChangeHandler={value => changeHandler(value)}
          onFocusHandler={() => this.handleDropDownOpen(true)}
          onBlurHandler={() => this.handleDropDownOpen(false)}
        />
        {isDropDownOpen
          ? (
            <StyledDropdownList
              theme={theme}
            >
              {results.map(result => (
                <StyledDropdownItem
                  key={result}
                  theme={theme}
                  onClick={() => this.handleSelect(result.action)}
                >
                  {result}
                </StyledDropdownItem>
              ))}
            </StyledDropdownList>
          )
          : null
        }

      </StyledSearchWithSuggestions>
    );
  }
}

SearchWithSuggestions.propTypes = {
  theme: PropTypes.shape({
    dropDownMenuHoverColor: PropTypes.string,
    inputBottomlineColor: PropTypes.string,
  }),
  results: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
  })),
  changeHandler: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
};

SearchWithSuggestions.defaultProps = {
  results: [],
  theme: {
    dropDownMenuHoverColor: defaultTheme.dropDownMenuHoverColor,
    inputBottomlineColor: defaultTheme.inputBottomlineColor,
  },
};


export default SearchWithSuggestions;
