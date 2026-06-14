import React, { PureComponent } from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../theme';

const pop = keyframes`
  0% {transform: scale(.5)}
  90% {transform: scale(1.1)}
  100% {transform: scale(1)}
`;

const popAnimationRules = css`
  ${pop} .25s ease-in-out;
`;

const glow = keyframes`
  0% {transform: scale(1); opacity: .5;}
  100% {transform: scale(1.75); opacity: 0}
`;

const glowAnimationRules = css`
  ${glow} 3s ease-in-out infinite;
`;

const appear = keyframes`
  0% {opacity: .1;}
  100% {opacity: 1;}
`;

const appearAnimationRules = css`
  ${appear} .25s;
`;


const StyledWrapper = styled.div`
  ${({ componentOnTop }) => (componentOnTop ? 'z-index: 25;' : undefined)};
  position: relative;
  display: inline-block;
`;

const StyledButtonContainer = styled.div`
  position: absolute;
  z-index: 5;
  ${({ bottom }) => (bottom ? 'bottom: 0px' : 'top: -10px')};
  ${({ right }) => (right ? 'right: 0px' : 'left: -10px')};
  height: 20px;
  width: 20px;
  animation: ${popAnimationRules};
  cursor: pointer;
`;

const StyledButton = styled.div`
  position: absolute;
  border-radius: 50%;
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.main};
  opacity: 1;  
`;

const StyledGlow = styled.div`
  position: absolute;
  border-radius: 50%;
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.main};
  animation: ${glowAnimationRules};
`;

const StyledMessageContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 20;
  width: ${({ width }) => width};
  max-width: ${({ maxWidth }) => maxWidth};
  max-height: ${({ maxHeight }) => maxHeight};
  padding: 1rem;
  background-color: ${({ theme }) => theme.main};
  opacity: .99;
  color: white;
  border-radius: 0 4px 4px 4px;
  animation: ${appearAnimationRules};
  animation-fill-mode: forwards;
`;

const StyledMessage = styled.div`
  font-size: .875rem;
`;

const StyledMessageTitle = styled.div`
  font-size: .875rem;
  margin-bottom: .5rem;
  font-weight: 700;
`;

class HelpBox extends PureComponent {
  constructor(props) {
    super(props);
    this.helpBox = React.createRef();
    this.state = { isOpen: false, isShown: false };
    this.handleOpen = this.handleOpen.bind(this);
    this.showTimerDelay = this.showTimerDelay.bind(this);
    this.showTimer = null;
  }

  componentDidMount() { this.showTimerDelay(); }

  componentDidUpdate() { this.showTimerDelay(); }

  componentWillUnmount() {
    clearTimeout(this.showTimer);
  }

  showTimerDelay() {
    if (this.props.visible) {
      this.showTimer = setTimeout(() => this.setState({ isShown: true }), Math.round(Math.random() * 500));
    } else {
      this.setState({ isShown: false });
    }
  }

  handleOpen(e, open) {
    e.stopPropagation();
    const { isOpen } = this.state;
    if (open && !isOpen) {
      this.setState({ isOpen: true });
    } else if (!open && isOpen) {
      this.setState({ isOpen: false });
    }
  }

  render() {
    const {
      bottom,
      componentOnTop,
      right,
      theme,
      children,
      title,
      message,
      visible,
      width,
      maxWidth,
      maxHeight,
      htmlContent
    } = this.props;
    const {
      isOpen,
      isShown,
    } = this.state;

    return (
      <StyledWrapper ref={this.helpBox} componentOnTop={componentOnTop}>
        {
          isShown && visible
            ? (
              <StyledButtonContainer
                bottom={bottom}
                right={right}
                onFocus={e => this.handleOpen(e, true)}
                onMouseOver={e => this.handleOpen(e, true)}
                onBlur={e => this.handleOpen(e, false)}
                onMouseOut={e => this.handleOpen(e, false)}
              >
                <StyledButton theme={theme} />
                <StyledGlow theme={theme} />
                {
                  isOpen
                    ? (
                      <StyledMessageContainer
                        theme={theme}
                        width={width}
                        maxWidth={maxWidth}
                        maxHeight={maxHeight}
                      >
                        <StyledMessageTitle>
                          {title}
                        </StyledMessageTitle>
                        <StyledMessage>
                          {
                            htmlContent
                              ? <div dangerouslySetInnerHTML={{ __html: message }} />
                              : message
                          }
                        </StyledMessage>
                      </StyledMessageContainer>
                    )
                    : null
                }
              </StyledButtonContainer>
            )
            : null
        }
        {children}
      </StyledWrapper>
    );
  }
}

HelpBox.propTypes = {
  bottom: PropTypes.bool,
  right: PropTypes.bool,
  children: PropTypes.node,
  componentOnTop: PropTypes.bool,
  theme: PropTypes.shape({
    main: PropTypes.string,
  }),
  message: PropTypes.string.isRequired,
  title: PropTypes.string,
  visible: PropTypes.bool,
  width: PropTypes.string,
  maxWidth: PropTypes.string,
  maxHeight: PropTypes.string,
  htmlContent: PropTypes.bool,
};

HelpBox.defaultProps = {
  componentOnTop: false,
  bottom: false,
  right: false,
  children: null,
  title: null,
  theme: {
    main: defaultTheme.main,
  },
  visible: true,
  width: '200px',
  maxWidth: 'none',
  maxHeight: 'none',
  htmlContent: false,
};

export default HelpBox;
