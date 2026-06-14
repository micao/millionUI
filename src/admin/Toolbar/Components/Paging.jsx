import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, toolbar, defaultTheme } from '../../theme';

const StyledPagingContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  ${({ borderLeft, dark, theme }) => (borderLeft ? `border-left: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  ${({ borderRight, dark, theme }) => (borderRight ? `border-right: 1px solid ${(dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};` : null)};
  padding: 0 ${margins.lg};
`;

const StyledPaging = styled.div``;

const StyledPagingIcon = styled.span`
  cursor: pointer;
  padding: .25em .2em;
  border-radius: 4px;
  font-size: .875rem;
  opacity: ${({ active }) => (active ? '.5' : '1')};
  cursor: ${({ active }) => (!active ? 'pointer' : 'auto')};
  color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
  &:hover {
    color: ${({ dark, theme }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
  }
`;

const StyledPagingList = styled.ul`
  display: inline-block;
  list-style: none;
  height: 100%;
  padding: 0;
  margin: 0;
`;

const StyledPagingItem = styled.li`
  display: inline-block;
  user-select: none;
  height: 100%;
  padding: .25em .4em;
  border-radius: 4px;
  margin: 0 .25em;
  font-size: ${toolbar.fontSize};
  border: ${({ active, theme, dark }) => (active ? `1px solid ${dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor}` : 'none')};
  cursor: ${({ active }) => (!active ? 'pointer' : 'auto')};
  color: ${({ theme, dark }) => (dark ? theme.toolbarDarkTextColor : theme.toolbarLightTextColor)};
  transition: .2s;
  &:hover {
    background-color: ${({ theme, dark, active }) => {
    if (active) return 'none';
    return dark ? `${theme.toolbarDarkTextColor}15` : `${theme.toolbarLightTextColor}15`;
  }}
  }
`;

const Paging = ({
  current,
  max,
  maxLinks,
  dark,
  theme,
  clickHandler,
  borderLeft,
  borderRight,
}) => {
  const getFirstLinkNumber = () => {
    if (current <= Math.floor(maxLinks / 2)) return 1;
    return current - Math.floor(maxLinks / 2);
  };

  const onClickHandler = (e, value) => {
    e.stopPropagation();
    clickHandler(value);
  };

  const renderLinks = () => {
    const Links = [];
    for (let i = getFirstLinkNumber(); i < maxLinks + getFirstLinkNumber() && i < max + 1; i += 1) {
      Links.push(
        <StyledPagingItem
          dark={dark}
          key={i}
          active={i === current}
          theme={theme}
          onClick={e => onClickHandler(e, i)}
        >
          {i}
        </StyledPagingItem>,
      );
    }
    return Links;
  };

  return (
    <StyledPagingContainer
      dark={dark}
      theme={theme}
      borderLeft={borderLeft}
      borderRight={borderRight}
    >
      <StyledPaging>
        <StyledPagingIcon
          dark={dark}
          theme={theme}
          active={current === 1}
          onClick={current === 1 ? undefined : e => onClickHandler(e, 1)}
        >
          <i className="fa fa-angle-double-left fa-fw" />
        </StyledPagingIcon>
        <StyledPagingIcon
          dark={dark}
          theme={theme}
          active={current === 1}
          onClick={current === 1 ? undefined : e => onClickHandler(e, current - 1)}
        >
          <i className="fa fa-angle-left fa-fw" />
        </StyledPagingIcon>
        <StyledPagingList>
          {renderLinks()}
        </StyledPagingList>
        <StyledPagingIcon
          dark={dark}
          theme={theme}
          active={current === max}
          onClick={current === max ? undefined : e => onClickHandler(e, current + 1)}
        >
          <i className="fa fa-angle-right fa-fw" />
        </StyledPagingIcon>
        <StyledPagingIcon
          dark={dark}
          theme={theme}
          active={current === max}
          onClick={current === max ? undefined : e => onClickHandler(e, max)}
        >
          <i className="fa fa-angle-double-right fa-fw" />
        </StyledPagingIcon>
      </StyledPaging>
    </StyledPagingContainer>
  );
};

Paging.propTypes = {
  borderLeft: PropTypes.bool,
  borderRight: PropTypes.bool,
  clickHandler: PropTypes.func.isRequired,
  current: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
  maxLinks: PropTypes.number,
  dark: PropTypes.bool,
  theme: PropTypes.shape({
    toolbarDarkTextColor: PropTypes.string,
    toolbarLightTextColor: PropTypes.string,
    toolbarDarkDividerColor: PropTypes.string,
    toolbarLightDividerColor: PropTypes.string,
  }),
};

Paging.defaultProps = {
  dark: false,
  borderLeft: true,
  borderRight: true,
  maxLinks: 5,
  theme: {
    toolbarDarkTextColor: defaultTheme.toolbarDarkTextColor,
    toolbarLightTextColor: defaultTheme.toolbarLightTextColor,
    toolbarDarkDividerColor: defaultTheme.toolbarDarkDividerColor,
    toolbarLightDividerColor: defaultTheme.toolbarLightDividerColor,
  },
};

export default Paging;
