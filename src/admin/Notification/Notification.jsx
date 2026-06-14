import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme, notification as notificationConfig } from '../theme';

const bubblePop = keyframes`
  0% {transform: scale(.8);}
  80% {transform: scale(1.1);}
  90% {transform: scale(.9);}  
  100% {transform: scale(1);}
`;

const getNotificationColor = (type, theme) => {
  switch (type) {
    case 'error':
      return theme.danger;
    case 'warning':
      return theme.warning;
    default:
      return theme.success;
  }
};

const StyledNotificationWrapper = styled.div`
  display: flex;
  position: fixed;
  bottom: 0;
  opacity: 0;
  z-index: 99999;
  padding: 10px;
  left: ${notificationConfig.left};
  align-items: center;
  border-radius: 4px;
  transition: .2s;
  background-color: ${({ type, theme }) => getNotificationColor(type, theme)};
  box-shadow: 1px 1px 3px 1px rgba(0,0,0,.1);
  
  &.active {
    bottom: 16px;
    opacity: 1;
  }
  
`;

StyledNotificationWrapper.displayName = 'StyledNotificationWrapper';

const animationRule = css`
  ${bubblePop} .5s ease-in-out;
`;

const StyledNotificationBubble = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background-color: #FFFFFF;
  &.active {
    animation: ${animationRule};
  }
`;

const StyledNotificationBubbleIcon = styled.i`
  font-size: 1.2rem;
  color: ${({ type, theme }) => getNotificationColor(type, theme)};
`;

StyledNotificationBubbleIcon.displayName = 'StyledNotificationBubbleIcon';

const StyledNotificationMessage = styled.div`
  padding: 0px 5px 0px 10px;
  font-size: 1em;
  font-weight: 400;
  color: white;
`;

StyledNotificationMessage.displayName = 'StyledNotificationMessage';


class Notification extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isVisible: false,
    };
  }

  componentDidUpdate(prevProps) {
    const { notification: { message, newNotification }, stopNotification } = this.props;
    const { isVisible } = this.state;
    const duration = () => {
      const messageLength = message.split(' ').length;
      return messageLength <= 4 ? 3000 : messageLength * 750;
    };

    if (!isVisible && (newNotification !== prevProps.notification.newNotification)) {
      this.setState({ isVisible: true }, () => {
        setTimeout(() => {
          stopNotification();
          this.setState({ isVisible: false });
        }, duration());
      });
    }
  }

  render() {
    const { isVisible } = this.state;
    const { notification, theme } = this.props;
    const { type, message } = notification;

    return (
      <StyledNotificationWrapper
        theme={theme}
        type={type}
        className={isVisible ? 'active' : ''}
      >
        <StyledNotificationBubble
          className={isVisible ? 'active' : ''}
        >
          <StyledNotificationBubbleIcon
            className={`fa fa-${type === 'error' ? 'times' : 'check'}`}
            theme={theme}
            type={type}
          />
        </StyledNotificationBubble>
        <StyledNotificationMessage>
          {message}
        </StyledNotificationMessage>
      </StyledNotificationWrapper>
    );
  }
}

Notification.propTypes = {
  notification: PropTypes.shape({
    type: PropTypes.oneOf(['success', 'error', 'warning']),
    newNotification: PropTypes.bool,
    message: PropTypes.string,
  }),
  theme: PropTypes.shape({
    danger: PropTypes.string,
    success: PropTypes.string,
    warning: PropTypes.string,
  }),
  stopNotification: PropTypes.func,
};

Notification.defaultProps = {
  notification: {
    type: 'success',
    newNotification: false,
    message: '',
  },
  theme: {
    danger: defaultTheme.danger,
    success: defaultTheme.success,
    warning: defaultTheme.warning,
  },
  stopNotification: () => null,
};

export default Notification;
