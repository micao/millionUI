import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Dashboard from '../Dashboard/Dashboard';

import { sidebar, defaultTheme } from '../theme';

const StyledContainer = styled.div``;

const StyledMain = styled.div`
  margin-left: ${sidebar.widthClose};
  width: calc(100% - ${sidebar.widthClose});
`;

class withLayout extends PureComponent {
  componentDidMount() {
    const { theme } = this.props;
    document.body.style.backgroundColor = theme.backgroundColor;
  }

  render() {
    const { header, toolbar, children } = this.props;
    return (
      <StyledContainer>
        <StyledMain>
          {header}
          {toolbar}
          <Dashboard>
            {children}
          </Dashboard>
        </StyledMain>
      </StyledContainer>
    );
  }
}

withLayout.propTypes = {
  children: PropTypes.node.isRequired,
  toolbar: PropTypes.node,
  header: PropTypes.node,
  theme: PropTypes.shape({
    backgroundColor: PropTypes.string,
  }),
};

withLayout.defaultProps = {
  toolbar: null,
  header: null,
  theme: {
    backgroundColor: defaultTheme.backgroundColor,
  },
};

export default withLayout;
