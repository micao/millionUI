import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

import Input from '../Form/Input';

import ResultCard from './Components/ResultCard/ResultCard';

const StyledSearch = styled.div`
  position: relative;
  width: 100%;
`;

const StyledSearchingIcon = styled.i`
  position: absolute;
  right: 0;
  top: .75rem;
  color: ${({ theme }) => theme.inputIconColor};
`;

const StyledDropBack = styled.div`
  display: block;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
`;

const StyledResultsBox = styled.div`
  position: absolute;
  overflow: hidden;
  padding-bottom: ${margins.xl};
  top: 100%;
  z-index: 20;
  width: 600px;
  border-radius: 4px;
  box-shadow: 2px 2px 5px 3px rgba(0,0,0,.1);
  background-color: ${({ theme }) => theme.cardColor};
`;

const StyledNoResult = styled.div`
  padding-top: ${margins.xl};
  text-align: center;
  color: ${({ theme }) => theme.headingColorLight};
`;

class Search extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isDropDownOpen: false,
    };
    this.toggleDropDown = this.toggleDropDown.bind(this);
    this.onChangeHandler = this.onChangeHandler.bind(this);
  }

  onChangeHandler(value) {
    const { handleChange } = this.props;
    handleChange(value);
  }

  toggleDropDown(isOpen) {
    const { resetSearchState } = this.props;
    const { isDropDownOpen } = this.state;
    if (isDropDownOpen === isOpen) return;
    this.setState({ isDropDownOpen: isOpen }, () => {
      if (!isDropDownOpen) resetSearchState();
    });
  }

  render() {
    const {
      theme,
      nameTrad,
      noResultTrad,
      searchTrad,
      results,
      resultTrad,
      resultsTrad,
      isSearching,
    } = this.props;
    const { isDropDownOpen } = this.state;

    return (
      <StyledSearch>
        {isDropDownOpen ? <StyledDropBack onClick={() => this.toggleDropDown(false)} /> : null}
        <Input
          theme={theme}
          icon="search"
          name="search"
          placeholder={searchTrad}
          onChangeHandler={this.onChangeHandler}
          onFocusHandler={() => this.toggleDropDown(true)}
        />
        {
          isSearching && <StyledSearchingIcon className="fa fa-spinner fa-pulse" theme={theme} />
        }
        {isDropDownOpen
          ? (
            <StyledResultsBox
              theme={theme}
            >
              {
                results.length === 0
                || results.every(result => result.results.length < 1)
                  ? (
                    <StyledNoResult theme={theme}>
                      {noResultTrad}
                    </StyledNoResult>
                  )
                  : results
                    .filter(result => result.results.length > 0)
                    .map(result => (
                      <ResultCard
                        theme={theme}
                        key={result.type}
                        results={result}
                        resultTrad={resultTrad}
                        resultsTrad={resultsTrad}
                        nameTrad={nameTrad}
                      />
                    ))
              }
            </StyledResultsBox>
          )
          : null
        }
      </StyledSearch>
    );
  }
}

Search.propTypes = {
  theme: PropTypes.shape({
    dividerColorLight: PropTypes.string,
    cardColor: PropTypes.string,
    headingColor: PropTypes.string,
    headingColorLight: PropTypes.string,
    main: PropTypes.string,
    mainDark: PropTypes.string,
    listOddBackgroundColor: PropTypes.string,
    searchTagHighlight: PropTypes.string,
    inputBottomlineColor: PropTypes.string,
    inputBottomlineFocusColor: PropTypes.string,
    inputIconColor: PropTypes.string,
    inputLabelColor: PropTypes.string,
    inputPlaceholderColor: PropTypes.string,
    inputTextColor: PropTypes.string,
  }),
  results: PropTypes.arrayOf(PropTypes.shape({
    type: PropTypes.string.isRequired,
  })),
  resultTrad: PropTypes.string.isRequired,
  resultsTrad: PropTypes.string.isRequired,
  nameTrad: PropTypes.string.isRequired,
  noResultTrad: PropTypes.string,
  searchTrad: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  resetSearchState: PropTypes.func,
  isSearching: PropTypes.bool,
};

Search.defaultProps = {
  noResultTrad: 'Aucun résultat',
  results: [],
  resetSearchState: () => null,
  isSearching: false,
  theme: {
    dividerColorLight: defaultTheme.dividerColorLight,
    cardColor: defaultTheme.cardColor,
    headingColor: defaultTheme.headingColor,
    headingColorLight: defaultTheme.headingColorLight,
    main: defaultTheme.main,
    mainDark: defaultTheme.mainDark,
    listOddBackgroundColor: defaultTheme.listOddBackgroundColor,
    searchTagHighlight: defaultTheme.searchTagHighlight,
    inputBottomlineColor: defaultTheme.inputBottomlineColor,
    inputBottomlineFocusColor: defaultTheme.inputBottomlineFocusColor,
    inputIconColor: defaultTheme.inputIconColor,
    inputLabelColor: defaultTheme.inputLabelColor,
    inputPlaceholderColor: defaultTheme.inputPlaceholderColor,
    inputTextColor: defaultTheme.inputTextColor,
  },
};


export default Search;
