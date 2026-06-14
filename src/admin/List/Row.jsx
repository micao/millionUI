import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme, margins, media } from '../theme';

const StyledList = styled.div`
  display: grid;
  padding-top: ${({ paddingTop }) => margins[paddingTop]};
  padding-bottom: ${({ paddingBottom }) => margins[paddingBottom]};
  grid-row-gap: ${({ rowGap }) => margins[rowGap]};
  grid-column-gap: ${({ colGap }) => margins[colGap]};
  grid-template-columns: ${({ mdCols }) => `repeat(${mdCols}, 1fr)`};
  border-bottom: ${({ borderBottom, theme }) => (borderBottom ? `1px solid ${theme.dividerColorLight} ` : null)};
  background-color: ${({ theme, backgroundColor }) => {
    switch (backgroundColor) {
      case 'light':
        return theme.listLightBackground;
      case 'danger':
        return theme.listDangerBackground;
      default:
        return 'none';
    }
  }};
  
  @media (min-width: ${media.lg}) {
    grid-template-columns: ${({ lgCols }) => `repeat(${lgCols}, 1fr)`};
  }

  @media (min-width: ${media.xl}) {
    grid-template-columns: ${({ xlCols }) => `repeat(${xlCols}, 1fr)`};
  }
`;

const Row = ({
  backgroundColor,
  borderBottom,
  children,
  colGap,
  paddingBottom,
  paddingTop,
  rowGap,
  theme,
  'md-cols': mdCols,
  'lg-cols': lgCols,
  'xl-cols': xlCols,
}) => (
  <StyledList
    backgroundColor={backgroundColor}
    borderBottom={borderBottom}
    colGap={colGap}
    paddingBottom={paddingBottom}
    paddingTop={paddingTop}
    rowGap={rowGap}
    theme={theme}
    mdCols={mdCols}
    lgCols={lgCols}
    xlCols={xlCols}
  >
    {children}
  </StyledList>
);

Row.propTypes = {
  backgroundColor: PropTypes.oneOf(['light', 'danger']),
  borderBottom: PropTypes.bool,
  children: PropTypes.node,
  colGap: PropTypes.oneOf(Object.keys(margins)),
  paddingBottom: PropTypes.oneOf(Object.keys(margins)),
  paddingTop: PropTypes.oneOf(Object.keys(margins)),
  'md-cols': PropTypes.number,
  'lg-cols': PropTypes.number,
  'xl-cols': PropTypes.number,
  rowGap: PropTypes.PropTypes.oneOf(Object.keys(margins)),
  theme: PropTypes.shape({
    listLightBackground: PropTypes.string,
    listDangerBackground: PropTypes.string,
    dividerColorLight: PropTypes.string,
  }),
};

Row.defaultProps = {
  backgroundColor: null,
  borderBottom: false,
  children: null,
  'md-cols': 3,
  'lg-cols': 3,
  'xl-cols': 3,
  colGap: 'md',
  paddingBottom: 'md',
  paddingTop: 'md',
  rowGap: 'md',
  theme: {
    listLightBackground: defaultTheme.listLightBackground,
    listDangerBackground: defaultTheme.listDangerBackground,
    dividerColorLight: defaultTheme.dividerColorLight,
  },
};

export default Row;
