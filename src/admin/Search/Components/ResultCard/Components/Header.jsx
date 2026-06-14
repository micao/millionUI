import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../../../../theme';

import icons from '../../../../Icon/icons';

const StyledHeader = styled.div`
  padding: 0 ${margins.xl};
  margin-bottom: ${margins.lg};
`;

const StyledIcon = styled.i`
  color: ${({ theme }) => theme.headingColor};
  margin-right: ${margins.md};
`;

const StyledTitle = styled.span`
  color: ${({ theme }) => theme.headingColor};
  margin-right: ${margins.md};
`;

const StyledResultsAmount = styled.span`
  color: ${({ theme }) => theme.headingColorLight};
`;

const Header = (props) => {
  const {
    theme,
    title,
    amount,
    icon,
  } = props;

  return (
    <StyledHeader>
      <StyledIcon theme={theme} className={`fa fa-${icons[icon]}`} />
      <StyledTitle theme={theme}>
        { title }
      </StyledTitle>
      <StyledResultsAmount theme={theme}>
        { amount ? `- ${amount}` : null }
      </StyledResultsAmount>
    </StyledHeader>
  );
};

Header.propTypes = {
  amount: PropTypes.string,
  icon: PropTypes.oneOf(Object.keys(icons)).isRequired,
  theme: PropTypes.shape({
    headingColor: PropTypes.string.isRequired,
    headingColorLight: PropTypes.string.isRequired,
  }).isRequired,
  title: PropTypes.string.isRequired,
};

Header.defaultProps = {
  amount: null,
};

export default Header;
