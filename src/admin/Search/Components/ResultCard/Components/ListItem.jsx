import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../../../../theme';

import ListItemTag from './ListItemTag';

const StyledListItem = styled.li`
  display: flex;
  padding: ${margins.md} ${margins.xl};
  margin: 0;
  font-size: .875rem;
  color: ${({ theme }) => theme.headingColor};
  cursor: pointer;
  
  &:nth-child(even){
    background-color: ${({ theme }) => theme.listOddBackgroundColor};
  }
  
  &:hover {
    background-color: ${({ theme }) => theme.main};
    color: white;
    
    div {
      color: white;
      
      > div {
        > span:nth-child(even){
          background-color: ${({ theme }) => theme.mainDark};
        }  
        span > span > span {
          background-color: ${({ theme }) => theme.cardColor}30;
        }
      }
    }
  }
  
`;

const StyledPrimary = styled.div`
  display: flex;
  align-items: center;
  width: 30%;
`;

const StyledTagsContainer = styled.div`
  display: flex;
  flex-wrap: nowrap;
  overflow: hidden;
  width: 70%;
`;

const ListItem = (props) => {
  const {
    theme,
    item: {
      primary,
      tags,
      highlight,
      link,
    },
  } = props;
  return (
    <a href={link} style={{ textDecoration: 'none' }}>
      <StyledListItem
        theme={theme}
      >
        <StyledPrimary>
          { primary }
        </StyledPrimary>
        <StyledTagsContainer>
          { tags.map(tag => (
            <ListItemTag theme={theme} key={tag} tag={tag} highlight={highlight} />
          ))}
        </StyledTagsContainer>
      </StyledListItem>
    </a>
  );
};

ListItem.propTypes = {
  theme: PropTypes.shape({
    cardColor: PropTypes.string.isRequired,
    main: PropTypes.string.isRequired,
    mainDark: PropTypes.string.isRequired,
    listOddBackgroundColor: PropTypes.string.isRequired,
    headingColor: PropTypes.string.isRequired,
  }).isRequired,
  item: PropTypes.shape({
    primary: PropTypes.string.isRequired,
    highlight: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
  }).isRequired,
};

export default ListItem;
