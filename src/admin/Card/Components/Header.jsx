import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import icons from '../../Icon/icons';
import Heading from '../../Text/Heading';
import CardHeaderOptions from './HeaderOptions';

import { card, margins, defaultTheme } from '../../theme';

const renderBorder = (props, color) => (props ? `1px solid ${color}` : 'none');

const StyledCardHeader = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  z-index: 10;
  padding: ${({ isMin }) => (isMin ? margins.lg : card.padding)} ${margins.xxl};
  border-top: ${({ borderTop, dark, theme }) => renderBorder(borderTop, dark ? theme.dividerColor : theme.dividerColorLight)};
  border-bottom: ${({
    isMin,
    borderBottom,
    dark,
    theme,
  }) => (isMin ? '' : renderBorder(borderBottom, dark ? theme.dividerColor : theme.dividerColorLight))};
  background-color: ${({ contrasted, theme }) => (contrasted ? theme.headingContrast : 'transparent')};
  cursor: ${({ minifiable }) => (minifiable ? 'pointer' : 'auto')};
`;

const StyledCardHeaderOptionsContainer = styled.div`
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
`;

const renderOptions = (options) => {
  if (options) {
    return options.map(o => (
      <CardHeaderOptions
        key={o.name}
        icon={o.icon}
        activeIcon={o.activeIcon}
        clickHandler={() => o.clickHandler()}
      />));
  }
  return null;
};

const Header = ({
  contrasted,
  children,
  theme,
  borderBottom,
  borderTop,
  danger,
  dark,
  toggleMin,
  isMin,
  title,
  options,
  minifiable,
}) => (
  <StyledCardHeader
    contrasted={contrasted}
    theme={theme}
    borderBottom={borderBottom}
    borderTop={borderTop}
    dark={dark}
    onClick={toggleMin}
    isMin={isMin}
    minifiable={minifiable}
  >
    <Heading
      size={isMin ? 14 : 20}
      caps={isMin}
      marginBottom="null"
      light={!dark}
      danger={danger}
      marginRight="lg"
      theme={theme}
    >
      {title}
    </Heading>
    {children}
    <StyledCardHeaderOptionsContainer>
      {renderOptions(options)}
      {minifiable ? <CardHeaderOptions icon="down" activeIcon="up" active={!isMin} clickHandler={toggleMin} /> : null}
    </StyledCardHeaderOptionsContainer>
  </StyledCardHeader>
);

Header.propTypes = {
  borderBottom: PropTypes.bool,
  borderTop: PropTypes.bool,
  contrasted: PropTypes.bool,
  children: PropTypes.node,
  danger: PropTypes.bool,
  isMin: PropTypes.bool,
  dark: PropTypes.bool,
  options: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    icon: PropTypes.oneOf(Object.keys(icons)).isRequired,
    activeIcon: PropTypes.oneOf(Object.keys(icons)).isRequired,
    clickHandler: PropTypes.func.isRequired,
  })),
  toggleMin: PropTypes.func,
  minifiable: PropTypes.bool,
  theme: PropTypes.shape({
    danger: PropTypes.string,
    headingContrast: PropTypes.string,
    headingColor: PropTypes.string,
    headingColorLight: PropTypes.string,
    cardColor: PropTypes.string,
    dividerColor: PropTypes.string,
    dividerColorLight: PropTypes.string,
  }),
  title: PropTypes.string.isRequired,
};

Header.defaultProps = {
  contrasted: false,
  borderBottom: false,
  borderTop: false,
  children: null,
  danger: false,
  isMin: false,
  dark: false,
  minifiable: false,
  options: null,
  toggleMin: () => null,
  theme: {
    danger: defaultTheme.danger,
    headingContrast: defaultTheme.headingContrast,
    headingColor: defaultTheme.headingColor,
    headingColorLight: defaultTheme.headingColorLight,
    cardColor: defaultTheme.cardColor,
    dividerColor: defaultTheme.dividerColor,
    dividerColorLight: defaultTheme.dividerColorLight,
  },
};

export default Header;
