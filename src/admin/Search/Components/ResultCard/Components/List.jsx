import React from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import ListItem from './ListItem';

const StyledList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const List = ({ results, theme }) => {
  return (
    <StyledList>
      {
        results
          .map(result => <ListItem theme={theme} key={v4()} item={result} />)
      }
    </StyledList>
  );
};

List.propTypes = {
  results: PropTypes.arrayOf(PropTypes.shape({
    primary: PropTypes.string.isRequired,
  })).isRequired,
};

export default List;
