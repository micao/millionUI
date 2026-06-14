import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../../theme';

const StyledToolbar = styled.ul`
  position: absolute;
  margin: 0;
  padding: 15px 0;
  top: 2rem;
  right: 2rem;
  z-index: 16;
  display: flex;
  flex-direction: column;
  list-style: none;
  background-color: #3E3E3E;
  width: 35px;
  border-radius: 8px;
  box-shadow: 1px 1px 3px 1px rgba(0,0,0,.1);
`;

const StyledToolbarButton = styled.li`
  display: flex;
  box-sizing: content-box;
  justify-content: center;
  align-items: center;
  width: 100%;
  cursor: pointer;
  font-size: 1rem;
  margin-bottom: 0;
  &:not(:last-of-type){
    margin-bottom: 10px;
  }
  &:hover i {
    opacity: 1;
    box-shading: 0px 0px 5px 0px rgba(0,0,0,.1);
  }
  &.borderBottom {
    padding-bottom: 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid #2E2E2E;
  }
`;

const StyledToolbarButtonIcon = styled.i`
  transition: .2s;
  opacity: .5;
  color: ${({ color, theme }) => (color ? theme[color] : 'white')};
`;

const Toolbar = ({ buttons, theme }) => (
  <StyledToolbar>
    {buttons.map(button => (
      <StyledToolbarButton
        key={button.name}
        className={button.class}
        onClick={() => button.clickHandler()}
      >
        <StyledToolbarButtonIcon
          theme={theme}
          color={button.color}
          className={`fa fa-${button.icon} ${button.flip ? 'fa-flip-horizontal' : ''}`}
        />
      </StyledToolbarButton>
    ))}
  </StyledToolbar>
);

Toolbar.propTypes = {
  theme: PropTypes.shape({
    success: PropTypes.string,
    danger: PropTypes.string,
  }),
  buttons: PropTypes.arrayOf(PropTypes.shape({
    color: PropTypes.oneOf([null, 'success', 'danger']),
  })).isRequired,
};

Toolbar.defaultProps = {
  theme: {
    success: defaultTheme.success,
    danger: defaultTheme.danger,
  },
};

export default Toolbar;
