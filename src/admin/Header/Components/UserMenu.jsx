import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../../theme';

const StyledUserMenuWrapper = styled.div`
  position: absolute;
  display: flex;
  margin-right: ${({ marginRight }) => margins[marginRight]};
  align-items: center;
  justify-content: center;
  top: 0;
  right: ${margins.xxl};
  height: 100%;
`;

const UserMenu = ({ marginRight, children }) => (
  <StyledUserMenuWrapper
    marginRight={marginRight}
  >
    {children}
  </StyledUserMenuWrapper>
);

UserMenu.propTypes = {
  marginRight: PropTypes.oneOf([0, ...Object.keys(margins)]),
  children: PropTypes.node.isRequired,
};

UserMenu.defaultProps = {
  marginRight: null,
};

export default UserMenu;
