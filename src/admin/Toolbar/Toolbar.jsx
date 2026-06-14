import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, toolbar, defaultTheme } from '../theme';

const StyledToolBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex: 0 0 auto;
  position: sticky;
  z-index: ${({ size }) => (size === 'big' ? 25 : 20)};
  height: ${({ size }) => (toolbar[size])};
  top: ${({ top }) => top};
  display: flex;
  border-top: ${({ borderTop }) => (borderTop ? '1px solid' : 'none')};
  border-bottom: 1px solid;
  padding-left: ${({ paddingLeft }) => margins[paddingLeft]};
  border-color: ${({ dark, theme }) => (dark ? theme.toolbarDarkDividerColor : theme.toolbarLightDividerColor)};
  background-color: ${({ dark, theme }) => (dark ? theme.toolbarDarkBackgroundColor : theme.toolbarLightBackgroundColor)};
  width: 100%;
  transition: margin-top .2s, border-color .1s .2s;
`;

const Toolbar = ({
  borderTop,
  dark,
  paddingLeft,
  theme,
  size,
  top,
  children,
}) => (
  <StyledToolBar
    borderTop={borderTop}
    dark={dark}
    paddingLeft={paddingLeft}
    theme={theme}
    size={size}
    top={top}
  >
    {React.Children.map(children, (child) => {
      if (!child) return null;
      return React.cloneElement(child, { dark });
    })}
  </StyledToolBar>
);

Toolbar.propTypes = {
  borderTop: PropTypes.bool,
  dark: PropTypes.bool,
  paddingLeft: PropTypes.oneOf(Object.keys(margins)),
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['small', 'big']),
  theme: PropTypes.shape({
    toolbarLightBackgroundColor: PropTypes.string,
    toolbarDarkBackgroundColor: PropTypes.string,
    toolbarLightDividerColor: PropTypes.string,
    toolbarDarkDividerColor: PropTypes.string,
  }),
  top: PropTypes.string,
};

Toolbar.defaultProps = {
  borderTop: true,
  dark: false,
  paddingLeft: null,
  size: 'small',
  top: '0px',
  theme: {
    toolbarLightBackgroundColor: defaultTheme.toolbarLightBackgroundColor,
    toolbarDarkBackgroundColor: defaultTheme.toolbarDarkBackgroundColor,
    toolbarLightDividerColor: defaultTheme.toolbarLightDividerColor,
    toolbarDarkDividerColor: defaultTheme.toolbarDarkDividerColor,
  },
};

export default Toolbar;
