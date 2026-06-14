import React from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

import Text from '../Text/Text';

const StyledList = styled.ul`
  list-style: none;
  padding-left: 30px;
  margin-bottom: ${({ marginBottom }) => theme.margins[marginBottom]};
`;

const StyledListItem = styled.li`
  &:before {
    position: absolute;
    margin-left: -26px;
    font-family: "Font Awesome 5 Free";
    font-weight: 900;
    content: "\\f00c";
    color: ${({ checkColor }) => theme.colors.solid[checkColor]};
    font-size: 1rem;
  }
`;

const ChecksList = (props) => {
  const { items, marginBottom, checkColor } = props;
  return (
    <StyledList marginBottom={marginBottom}>
      {
        items.map(item => (
          <StyledListItem
            key={v4()}
            checkColor={checkColor}
          >
            <Text size={1} dangerouslySetInnerHTML={{ __html: item }} />
          </StyledListItem>
        ))
      }
    </StyledList>
  );
};

ChecksList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string),
  marginBottom: PropTypes.oneOf(Object.keys(theme.margins)),
  checkColor: PropTypes.oneOf(Object.keys(theme.colors.solid)),
};

ChecksList.defaultProps = {
  checkColor: 'green',
  marginBottom: '10',
  items: [''],
};

export default ChecksList;
