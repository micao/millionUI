import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../theme';

const StyledLinksListContainer = styled.div`
  
`;

const StyledLinksListLabel = styled.span`
  color: ${({ theme }) => theme.headingColor};
  font-size: 1rem;
  font-weight: 600;
`;

const StyledLinksList = styled.ul`
  list-style: none;
  padding: 1rem 0;
  margin: 0;
`;

const StyledLinksListItem = styled.li`
  color: ${({ theme }) => theme.headingColorLight};
  margin: 0 0 .75rem 0;
  margin-left: .1rem;
  padding-left: .5rem;
  border-left: 2px solid transparent;
  font-size: .875rem;
  cursor: pointer;
  transition: .1s;
  font-weight: 300;
  
  &:hover {
    color: ${({ theme }) => theme.headingColor};
  }
  
  &.active {
    color: ${({ theme }) => theme.headingColor};
    border-left: 2px solid ${({ theme }) => theme.main}
  }
  
`;

const LinksList = ({ links, theme }) => (
  <StyledLinksListContainer>
    <StyledLinksListLabel
      theme={theme}
    >
      {links.title}
    </StyledLinksListLabel>
    <StyledLinksList>
      {
        links.links.map(link => (
          <StyledLinksListItem
            key={link.name}
            onClick={link.action}
            theme={theme}
            className={link.active ? 'active' : ''}
          >
            {link.name}
          </StyledLinksListItem>
        ))
      }
    </StyledLinksList>
  </StyledLinksListContainer>
);

LinksList.propTypes = {
  links: PropTypes.shape({
    title: PropTypes.string.isRequired,
    links: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      action: PropTypes.func.isRequired,
      active: PropTypes.bool,
    })).isRequired,
  }).isRequired,
  theme: PropTypes.shape({
    headingColor: PropTypes.string,
    headingColorLight: PropTypes.string,
    main: PropTypes.string,
  }),
};

LinksList.defaultProps = {
  theme: {
    headingColor: defaultTheme.headingColor,
    headingColorLight: defaultTheme.headingColorLight,
    main: defaultTheme.main,
  },
};

export default LinksList;
