import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { media, margins, defaultTheme } from '../theme';

const gridTemplates = (md, lg, xl) => ({
  wrapper: {
    xl: `repeat(${xl}, 1fr)`,
    lg: `repeat(${lg}, 1fr)`,
    md: `repeat(${md}, 1fr)`,
  },
  'item-wrapper': {
    xl: '1fr 5fr',
    lg: '1fr 5fr',
    md: '1fr 4fr',
  },
});

const renderBorder = (props, color) => (props ? `1px solid ${color}` : 'none');

const StyledRow = styled.section`
  display: grid;
  grid-row-gap: ${({ rowGap }) => margins[rowGap]};
  grid-column-gap: ${({ columnGap }) => margins[columnGap]};
  margin: ${({ margin }) => (margin ? `0 ${margins.xxl};` : '0')};
  margin-top: ${({ marginTop }) => margins[marginTop]};
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  padding: ${({ noPadding }) => (noPadding ? '0' : `${margins.xxl} 0;`)};
  padding-top: ${({ paddingTop }) => margins[paddingTop]};
  padding-bottom: ${({ paddingBottom }) => margins[paddingBottom]};
  grid-template-columns: ${({ xlCols, type }) => gridTemplates(null, null, xlCols)[type].xl};
  border-top: ${({ borderTop, light, theme }) => renderBorder(borderTop, light ? theme.dividerColorLight : theme.dividerColor)};
  border-bottom: ${({ borderBottom, light, theme }) => renderBorder(borderBottom, light ? theme.dividerColorLight : theme.dividerColor)};
  &:last-of-type {
    border-bottom: none;
  }
  @media (max-width: ${media.xl}) {
    grid-template-columns: ${({ lgCols, type }) => gridTemplates(null, lgCols)[type].lg};
  }
  @media (max-width: ${media.lg}) {
    grid-template-columns: ${({ mdCols, type }) => gridTemplates(mdCols)[type].md};
  }
`;

const Row = ({
  borderBottom,
  borderTop,
  children,
  columnGap,
  light,
  marginBottom,
  marginTop,
  margin,
  noPadding,
  paddingBottom,
  paddingTop,
  rowGap,
  theme,
  type,
  'md-cols': mdCols,
  'lg-cols': lgCols,
  'xl-cols': xlCols,
}) => (
  <StyledRow
    borderBottom={borderBottom}
    borderTop={borderTop}
    columnGap={columnGap}
    light={light}
    marginBottom={marginBottom}
    marginTop={marginTop}
    margin={margin}
    noPadding={noPadding}
    paddingBottom={paddingBottom}
    paddingTop={paddingTop}
    rowGap={rowGap}
    theme={theme}
    type={type}
    mdCols={mdCols}
    lgCols={lgCols}
    xlCols={xlCols}
  >
    {children}
  </StyledRow>
);

Row.propTypes = {
  borderBottom: PropTypes.bool,
  borderTop: PropTypes.bool,
  children: PropTypes.node.isRequired,
  columnGap: PropTypes.oneOf(Object.keys(margins)),
  light: PropTypes.bool,
  marginBottom: PropTypes.oneOf([...Object.keys(margins), 0]),
  marginTop: PropTypes.oneOf([...Object.keys(margins), 0]),
  margin: PropTypes.bool,
  noPadding: PropTypes.bool,
  paddingBottom: PropTypes.oneOf([...Object.keys(margins), 0]),
  paddingTop: PropTypes.oneOf([...Object.keys(margins), 0]),
  'md-cols': PropTypes.number,
  'lg-cols': PropTypes.number,
  'xl-cols': PropTypes.number,
  rowGap: PropTypes.oneOf(Object.keys(margins)),
  theme: PropTypes.shape({
    dividerColor: PropTypes.string,
    dividerColorLight: PropTypes.string,
  }),
  type: PropTypes.oneOf(Object.keys(gridTemplates())),
};

Row.defaultProps = {
  borderBottom: false,
  borderTop: false,
  columnGap: 'lg',
  light: false,
  marginBottom: 0,
  marginTop: 0,
  margin: true,
  noPadding: false,
  paddingBottom: 0,
  paddingTop: 0,
  'md-cols': 2,
  'lg-cols': 4,
  'xl-cols': 5,
  rowGap: 'xl',
  type: 'wrapper',
  theme: {
    dividerColor: defaultTheme.dividerColor,
    dividerColorLight: defaultTheme.dividerColorLight,
  },
};

export default Row;
