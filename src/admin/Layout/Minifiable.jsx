import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { card, defaultTheme } from '../theme';

const StyledWrapper = styled.div`
  position: relative;
  &::after {
    display: ${({ statusBar }) => (statusBar ? 'block' : 'none')};
    position: absolute;
    z-index: 16;
    top: 0;
    left: 0;
    content: '';
    border-radius: ${card.borderRadius} 0 0 0;
    background-color: ${({ statusBar, theme }) => (statusBar ? theme[statusBar] : '')};
    width: 5px;
    height: 100%;
  }
`;

class Minifiable extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isMin: true,
      maxByUser: null,
    };
    this.toggleMin = this.toggleMin.bind(this);
  }

  static getDerivedStateFromProps(props, state) {
    if (!state.isMin && state.maxByUser) return { isMin: false };
    if (props.maxByDefault && state.maxByUser == null) return { isMin: false };
    if (props.index !== 0 && !state.isMin) return { isMin: true };
    return null;
  }

  toggleMin() {
    this.setState(prevState => ({
      isMin: !prevState.isMin,
      maxByUser: prevState.isMin,
    }));
  }

  render() {
    const {
      theme,
      statusBar,
      header,
      content,
    } = this.props;
    const {
      maxByUser,
      isMin,
    } = this.state;
    return (
      <StyledWrapper
        theme={theme}
        statusBar={statusBar}
      >
        {React.cloneElement(
          header,
          {
            toggleMin: this.toggleMin,
            isMin:
              maxByUser !== null
              && maxByUser !== false
                ? false
                : isMin,
            minifiable: true,
          },
        )}
        {
          isMin
            ? null
            : (
              React.cloneElement(
                content,
                {
                  toggleMin: this.toggleMin,
                },
              )
            )
        }
      </StyledWrapper>
    );
  }
}

Minifiable.propTypes = {
  content: PropTypes.node.isRequired,
  header: PropTypes.node.isRequired,
  statusBar: PropTypes.oneOf([null, 'success', 'warning', 'danger']),
  theme: PropTypes.shape({
    danger: PropTypes.string,
    success: PropTypes.string,
    warning: PropTypes.string,
  }),
};

Minifiable.defaultProps = {
  statusBar: null,
  theme: {
    danger: defaultTheme.danger,
    success: defaultTheme.success,
    warning: defaultTheme.warning,
  },
};

export default Minifiable;
