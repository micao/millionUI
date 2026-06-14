import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { card, margins, defaultTheme } from '../../theme';
import icons from '../../Icon/icons';

const StyledHeaderOption = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 100%;
  margin-right: ${margins.lg};
  cursor: pointer;
  &:last-of-type {
    margin-right: calc(${card.padding} * 1.5);
  }
`;

const StyledHeaderOptionIcon = styled.i`
  color: ${({ theme }) => theme.headingColorLight};
  transition: .2s;
  font-size: .875em;
  &:hover {
    color: ${({ theme }) => theme.headingColor};
  }
`;

const HeaderOptions = ({
  theme,
  active,
  activeIcon,
  icon,
  clickHandler,
}) => (
  <StyledHeaderOption>
    <StyledHeaderOptionIcon
      theme={theme}
      className={`fa fa-${active ? icons[activeIcon] : icons[icon]}`}
      onClick={(e) => { e.stopPropagation(); clickHandler('hello'); }}
    />
  </StyledHeaderOption>
);

HeaderOptions.propTypes = {
  active: PropTypes.bool,
  activeIcon: PropTypes.oneOf([...Object.keys(icons)]).isRequired,
  clickHandler: PropTypes.func.isRequired,
  theme: PropTypes.shape({
    headingColor: PropTypes.string,
    headingColorLight: PropTypes.string,
  }),
  icon: PropTypes.oneOf([...Object.keys(icons)]).isRequired,
};

HeaderOptions.defaultProps = {
  active: false,
  theme: {
    headingColor: defaultTheme.headingColor,
    headingColorLight: defaultTheme.headingColorLight,
  },
};

export default HeaderOptions;
