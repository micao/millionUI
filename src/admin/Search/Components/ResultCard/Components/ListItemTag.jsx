import React from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../../../../theme';

const StyledTag = styled.div`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  height: 100%;
  color: ${({ theme }) => theme.headingColorLight};
  font-size: .75rem;
`;

const StyledHeader = styled.span`
  margin-right: ${margins.md};
`;

const StyledValue = styled.span`
  padding: .25rem;
  margin-right: ${margins.md};
  border-radius: 2px;
  background-color: ${({ theme }) => theme.dividerColorLight};
`;

const StyledHighLight = styled.span`
  background-color: ${({ theme }) => theme.searchTagHighlight};
  border-radius: 2px;
`;

const ListItemTag = (props) => {
  const { theme, highlight, tag: { header, value } } = props;

  const highligther = (val, term) => {
    if (!term) return val;
    const valueString = String(val);
    return (
      <span>
        {
          valueString
            .toLowerCase()
            .split(term.toLowerCase())
            .reduce((prev, curr, i) => {
              if (!i) return [curr];
              return [...prev,
                <StyledHighLight
                  theme={theme}
                  key={v4()}
                >
                  { term }
                </StyledHighLight>,
                ...curr];
            }, [])
        }
      </span>
    );
  };

  return (
    <StyledTag
      theme={theme}
    >
      <StyledHeader>
        { header }
      </StyledHeader>
      <StyledValue
        theme={theme}
      >
        { highligther(value, highlight) }
      </StyledValue>
    </StyledTag>
  );
};

ListItemTag.propTypes = {
  tag: PropTypes.shape({
    header: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  }).isRequired,
  theme: PropTypes.shape({
    headingColorLight: PropTypes.string.isRequired,
    dividerColorLight: PropTypes.string.isRequired,
    searchTagHighlight: PropTypes.string.isRequired,
  }).isRequired,
  highlight: PropTypes.string,
};

ListItemTag.defaultProps = {
  highlight: null,
};

export default ListItemTag;
