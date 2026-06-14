import React from 'react';
import PropTypes from 'prop-types';
import { StyledModalToolBar } from './ModalToolBarStyles';
import { defaultTheme } from '../../theme';

const ModalToolBar = ({ children, theme }) => (
  <StyledModalToolBar
    theme={theme}
  >
    {children}
  </StyledModalToolBar>
);

ModalToolBar.propTypes = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.shape({
    modalDividerColor: PropTypes.string,
  }),
};

ModalToolBar.defaultProps = {
  theme: {
    modalDividerColor: defaultTheme.dividerColorLight,
  },
};

export default ModalToolBar;
