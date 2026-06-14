import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import icons from '../Icon/icons';
import { margins, defaultTheme } from '../theme';

const StyledPopup = styled.span`
  position: absolute;
  right: 0;
  transform: translateX(100%) translate(.5rem);
  display: flex;
  margin-left: ${margins.md};
  align-items: center;
  justify-content: center;
  background-color: ${({ type, theme }) => (type === 'process' ? 'transparent' : theme[type])};
  padding: ${({ type }) => (type === 'process' ? '0' : '.25rem .5rem')};
  font-size: ${({ type }) => (type === 'process' ? '.9rem' : '12px')};
  border-radius: 5rem;
  color: ${({ type, theme }) => (type === 'process' ? theme.main : theme.badgeTextColor)};
`;

const StyledIcon = styled.i`
  color: ${({ theme }) => theme.badgeTextColor};
`;

const StyledMessage = styled.span`
  margin-left: .2rem;
`;

const renderIcon = ({
  icon,
  type,
  successIcon,
  errorIcon,
  processingIcon,
}) => {
  let selectedIcon;
  if (!icon) return null;
  if (type === 'success') selectedIcon = icons[successIcon];
  else if (type === 'danger') selectedIcon = icons[errorIcon];
  else selectedIcon = icons[processingIcon];
  return <StyledIcon className={`fa fa-${selectedIcon}`} />;
};

renderIcon.propTypes = {
  icon: PropTypes.bool.isRequired,
  type: PropTypes.oneOf(['success', 'danger', 'process']).isRequired,
  errorIcon: PropTypes.oneOf(Object.keys(icons)).isRequired,
  successIcon: PropTypes.oneOf(Object.keys(icons)).isRequired,
  processingIcon: PropTypes.oneOf(Object.keys(icons)).isRequired,
};

const renderMessage = ({ successMessage, errorMessage, type }) => {
  switch (type) {
    case 'success':
      return (
        <StyledMessage>
          {successMessage}
        </StyledMessage>
      );
    case 'danger':
      return (
        <StyledMessage>
          {errorMessage}
        </StyledMessage>
      );
    default:
      return '';
  }
};

const LoadingPopup = ({
  theme,
  type,
  icon,
  successIcon,
  errorIcon,
  processingIcon,
  successMessage,
  errorMessage,
}) => (
  <StyledPopup
    theme={theme}
    type={type}
  >
    {renderIcon({
      icon,
      type,
      successIcon,
      errorIcon,
      processingIcon,
    })}
    {renderMessage({ successMessage, errorMessage, type })}
  </StyledPopup>
);

LoadingPopup.propTypes = {
  type: PropTypes.oneOf(['success', 'danger', 'process']),
  errorMessage: PropTypes.string,
  successMessage: PropTypes.string,
  errorIcon: PropTypes.oneOf(Object.keys(icons)),
  successIcon: PropTypes.oneOf(Object.keys(icons)),
  processingIcon: PropTypes.oneOf(Object.keys(icons)),
  icon: PropTypes.bool,
  theme: PropTypes.shape({
    main: PropTypes.string,
    badgeTextColor: PropTypes.string,
    success: PropTypes.string,
    danger: PropTypes.string,
  }),
};

LoadingPopup.defaultProps = {
  errorMessage: '',
  errorIcon: 'cross',
  icon: true,
  processingIcon: 'processing',
  successMessage: '',
  successIcon: 'check',
  type: 'process',
  theme: {
    main: defaultTheme.main,
    badgeTextColor: defaultTheme.badgeTextColor,
    success: defaultTheme.success,
    danger: defaultTheme.danger,
  },
};

export default LoadingPopup;
