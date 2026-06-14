import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme, margins } from '../theme';

const StyledButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: ${({ marginRight }) => margins[marginRight]};
  width: 25px;
  height: 25px;
  border-radius: 30px;
  background-color: ${({ active, theme }) => (active ? theme.main : theme.dividerColorLight)};
  transition: .2s;
  cursor: pointer;
  
  &:hover {
    box-shadow: 1px 1px 6px 2px rgba(0,0,0,.05);
    background-color: ${({ theme, active }) => (active ? theme.mainDark : theme.dividerColor)};
  }
  
`;

const StyledButtonIcon = styled.i`
  color: white;
  font-size: .875rem;
`;

const HelpBoxButton = ({
  theme,
  active,
  action,
  marginRight,
}) => (
  <StyledButton
    theme={theme}
    active={active}
    onClick={() => action()}
    marginRight={marginRight}
  >
    <StyledButtonIcon className="fa fa-question fa-fw" />
  </StyledButton>
);

HelpBoxButton.propTypes = {
  action: PropTypes.func.isRequired,
  active: PropTypes.bool,
  theme: PropTypes.shape({
    main: PropTypes.string,
    mainDark: PropTypes.string,
    dividerColor: PropTypes.string,
    dividerColorLight: PropTypes.string,
  }),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
};

HelpBoxButton.defaultProps = {
  active: false,
  theme: {
    main: defaultTheme.main,
    mainDark: defaultTheme.mainDark,
    dividerColor: defaultTheme.dividerColor,
    dividerColorLight: defaultTheme.dividerColorLight,
  },
  marginRight: 'lg',
};

export default HelpBoxButton;
