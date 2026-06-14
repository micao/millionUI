import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Search from '../../Search/Search';

const StyledSearchBar = styled.div`
  display: inline-flex;
  align-items: center;
  min-width: 250px;
`;

const SearchBar = (props) => {
  const {
    nameTrad,
    searchTrad,
    handleChange,
    results,
    resultTrad,
    resultsTrad,
    isSearching,
    theme,
  } = props;
  return (
    <StyledSearchBar>
      <Search
        results={results}
        handleChange={handleChange}
        resultTrad={resultTrad}
        resultsTrad={resultsTrad}
        searchTrad={searchTrad}
        nameTrad={nameTrad}
        theme={theme}
        isSearching={isSearching}
      />
    </StyledSearchBar>
  );
};


SearchBar.propTypes = {
  results: PropTypes.arrayOf(PropTypes.shape({
    type: PropTypes.string.isRequired,
  })),
  resultTrad: PropTypes.string,
  resultsTrad: PropTypes.string,
  nameTrad: PropTypes.string.isRequired,
  searchTrad: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  isSearching: PropTypes.bool,
};

SearchBar.defaultProps = {
  isSearching: false,
  results: [],
  resultTrad: 'result',
  resultsTrad: 'results',
};

export default SearchBar;
