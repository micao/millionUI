import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../theme';

const StyledDashboard = styled.div`
  display: grid;
  grid-auto-flow: dense;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-gap: ${margins.lg};
  box-sizing: border-box;
  padding: ${margins.xxl}; 
  width: 100%;
`;

const Dashboard = ({ children }) => (
  <StyledDashboard>
    {children}
  </StyledDashboard>
);

Dashboard.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Dashboard;
