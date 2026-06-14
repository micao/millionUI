import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../../theme';

const StyledContentContainer = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 ${margins.lg};
`;

const ToolbarContent = ({ children }) => (
  <StyledContentContainer>
    {children}
  </StyledContentContainer>
);

ToolbarContent.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ToolbarContent;
