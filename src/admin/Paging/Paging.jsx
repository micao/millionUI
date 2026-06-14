import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme, margins } from '../theme';

const StyledPagingContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
`;

const StyledPaging = styled.div`
  
`;

const StyledPagingIcon = styled.span`
  cursor: pointer;
  padding: .25em .4em;
  border-radius: 4px;
  cursor: ${({ active }) => (!active ? 'pointer' : 'auto')};
  color: ${({ active, theme }) => (!active ? theme.pagingAvailable : theme.pagingDisabled)};
  &:hover {
    color: ${({ active, theme }) => (!active ? theme.pagingCurrent : theme.pagingDisabled)};
  }
`;

const StyledPagingList = styled.ul`
  display: inline-block;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const StyledPagingItem = styled.li`
  display: inline-block;
  user-select: none;
  padding: .25em .4em;
  border-radius: 4px;
  margin: 0 .25em;
  border: ${({ active, theme }) => (active ? `1px solid ${theme.pagingCurrent}` : 'none')};
  cursor: ${({ active }) => (!active ? 'pointer' : 'auto')};
  color: ${({ active, theme }) => (!active ? theme.pagingAvailable : theme.pagingCurrent)};
  transition: .2s;
  &:hover {
    background-color: ${({ active, theme }) => (!active ? theme.pagingAvailableBackgroundHover : 'transparent')};
  }
`;

const Paging = ({
  current,
  maxLinks,
  clickHandler,
  theme,
  marginBottom,
  max,
}) => {
  function getFirstLinkNumber() {
    if (current <= Math.floor(maxLinks / 2)) return 1;
    return current - Math.floor(maxLinks / 2);
  }

  function handleClick(e, condition, value) {
    e.preventDefault();
    if (!condition) return;
    clickHandler(value);
  }

  function renderLinks() {
    const Links = [];
    for (let i = getFirstLinkNumber(); i < maxLinks + getFirstLinkNumber() && i < max + 1; i += 1) {
      Links.push(
        <StyledPagingItem
          key={i}
          active={i === current}
          theme={theme}
          onClick={e => handleClick(e, i !== current, i)}
        >
          {i}
        </StyledPagingItem>,
      );
    }
    return Links;
  }

  return (
    <StyledPagingContainer
      marginBottom={marginBottom}
    >
      <StyledPaging>
        <StyledPagingIcon
          theme={theme}
          active={current === 1}
          onClick={current === 1 ? undefined : e => handleClick(e, current !== 1, 1)}
        >
          <i className="fa fa-angle-double-left fa-fw" />
        </StyledPagingIcon>
        <StyledPagingIcon
          theme={theme}
          active={current === 1}
          onClick={current === 1 ? undefined : e => handleClick(e, current !== 1, current - 1)}
        >
          <i className="fa fa-angle-left fa-fw" />
        </StyledPagingIcon>
        <StyledPagingList>
          {renderLinks()}
        </StyledPagingList>
        <StyledPagingIcon
          theme={theme}
          active={current === max}
          onClick={current === max ? undefined : e => handleClick(e, current !== max, current + 1)}
        >
          <i className="fa fa-angle-right fa-fw" />
        </StyledPagingIcon>
        <StyledPagingIcon
          theme={theme}
          active={current === max}
          onClick={current === max ? undefined : e => handleClick(e, current !== max, max)}
        >
          <i className="fa fa-angle-double-right fa-fw" />
        </StyledPagingIcon>
      </StyledPaging>
    </StyledPagingContainer>
  );
};

Paging.propTypes = {
  clickHandler: PropTypes.func.isRequired,
  current: PropTypes.number.isRequired,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  max: PropTypes.number.isRequired,
  maxLinks: PropTypes.number,
  theme: PropTypes.shape({
    pagingAvailable: PropTypes.string,
    pagingAvailableBackgroundHover: PropTypes.string,
    pagingCurrent: PropTypes.string,
    pagingDisabled: PropTypes.string,
  }),
};

Paging.defaultProps = {
  maxLinks: 5,
  marginBottom: 'md',
  theme: {
    pagingAvailable: defaultTheme.pagingAvailable,
    pagingAvailableBackgroundHover: defaultTheme.pagingAvailableBackgroundHover,
    pagingCurrent: defaultTheme.pagingCurrent,
    pagingDisabled: defaultTheme.pagingDisabled,
  },
};

export default Paging;
