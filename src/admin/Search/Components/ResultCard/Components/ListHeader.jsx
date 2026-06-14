import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../../../../theme';

const StyledListHeader = styled.div`
  margin: 0 ${margins.xl};
  padding: ${margins.md} 0;
  border-color: ${({ theme }) => theme.dividerColorLight};
  border-style: solid;
  border-width: 1px 0px 1px 0px;
  font-size: .875rem;
  color: ${({ theme }) => theme.headingColorLight};
`;

const ListHeader = (props) => {
  const { title, theme } = props;

  return (
    <StyledListHeader
      theme={theme}
    >
      { title }
    </StyledListHeader>
  );
};

ListHeader.propTypes = {
  title: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    dividerColorLight: PropTypes.string.isRequired,
    headingColorLight: PropTypes.string.isRequired,
  }).isRequired,
};

export default ListHeader;
