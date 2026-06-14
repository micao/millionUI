import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';
import { defaultTheme } from '../../theme';

const StyledUserNotification = styled.div`
  position: relative;
  margin-right: 1.5em;
`;

const ringAnimation = keyframes`
  0% { transform: rotate(-45deg); }
  20% { transform: rotate(45deg); }
  40% { transform: rotate(-35deg); }
  60% { transform: rotate(25deg); }
  80% { transform: rotate(-15deg); }
  95% { transform: rotate(-5deg); }
  100% { transform: rotate(0deg); } 
`;

const ringAnimationRules = css`
  ${ringAnimation} .5s ease;
`;

const StyledIcon = styled.i`
  font-size: 24px;
  color: ${({ theme }) => theme.headerTextColor};
  animation: ${({ isRinging }) => (isRinging ? ringAnimationRules : '')};
  transform-origin: 50% 50%;
`;

const bulletAnimation = keyframes`
  0% { transform: scale(1,1); box-shadow: 0px 0px rgba(0,0,0,0); }
  80% { transform: scale(1.2,1.2); box-shadow: 0px 0px 5px 1px rgba(0,0,0,0.1); }
  10% { transform: scale(1,1); }
`;

const bulletAnimationRules = css`
  ${bulletAnimation} .5s ease;
`;

const StyledBullet = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: -4px;
  right: -8px;
  width: 18px;
  height: 18px;
  font-size: 12px;
  color: white;
  border-radius: 20px;
  animation: ${({ isRinging }) => (isRinging ? bulletAnimationRules : '')};
  line-height: 120%;
  background-color: #FF2400;
`;

class Notification extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isRinging: false,
    };
    this.onRing = this.onRing.bind(this);
  }

  onRing() {
    this.setState({
      isRinging: true,
    });
    const timer = setInterval(() => {
      clearInterval(timer);
      return this.setState({
        isRinging: false,
      });
    }, 500);
  }

  render() {
    const { theme } = this.props;
    const { isRinging } = this.state;
    return (
      <StyledUserNotification onClick={() => this.onRing()}>
        <StyledIcon className="fa fa-bell" theme={theme} isRinging={isRinging} />
        <StyledBullet isRinging={isRinging}>
          9
        </StyledBullet>
      </StyledUserNotification>
    );
  }
}

Notification.propTypes = {
  theme: PropTypes.shape({
    headerTextColor: PropTypes.string,
  }),
};

Notification.defaultProps = {
  theme: {
    headerTextColor: defaultTheme.headerTextColor,
  },
};

export default Notification;
