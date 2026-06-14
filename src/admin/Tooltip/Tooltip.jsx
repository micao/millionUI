import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { defaultTheme } from '../theme';

const StyledToolip = styled.span`
  position: relative;
  display: inline-block;
  &::after {
    position: absolute;
    top: 10%;
    display: inline-block;
    content: 'i';
    width: .7rem;
    height: .7rem;
    border-radius: 20px;
    font-size: .6rem;
    text-align: center;
    color: ${({ theme }) => theme.tooltipTextColor};
    background-color: ${({ theme }) => (theme.tooltipColor)};
  }
`;
const StyledToolipText = styled.span`
  position: absolute;
  left: 0;
  top: 120%;
  z-index: 15;
  visibility: ${({ visible }) => (visible ? 'visible' : 'hidden')};
  opacity: ${({ visible }) => (visible ? '1' : '0')};
  padding: .35rem .7rem;
  background-color: ${({ theme }) => (theme.tooltipColor)};
  border-radius: 4px;
  transition: .2s opacity;
  color: ${({ theme }) => theme.tooltipTextColor};
  font-size: 14px;
  text-align: ${({ align }) => align};
  box-shadow: 1px 1px 3px 1px rgba(0,0,0,.05);
  &::after {
    position: absolute;
    content: '';
    top: 0;
    left: 1.5rem;
    width: 0; 
    height: 0; 
    border-left: .5em solid transparent;
    border-right: .5em solid transparent;
    border-bottom: .5em solid ${({ theme }) => (theme.tooltipColor)};
    transform: translateY(-99%);
  }
`;

class Tooltip extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isVisible: false,
    };
  }

  setVisible() {
    this.setState({
      isVisible: true,
    });
  }

  setInvisible() {
    this.setState({
      isVisible: false,
    });
  }

  render() {
    const {
      children,
      theme,
      align,
      text,
    } = this.props;
    const {
      isVisible,
    } = this.state;
    return (
      <StyledToolip
        onMouseOver={() => this.setVisible()}
        onFocus={() => this.setVisible()}
        onMouseOut={() => this.setInvisible()}
        onBlur={() => this.setInvisible()}
        theme={theme}
      >
        {children}
        <StyledToolipText
          align={align}
          theme={theme}
          visible={isVisible}
        >
          {text}
        </StyledToolipText>
      </StyledToolip>
    );
  }
}

Tooltip.propTypes = {
  align: PropTypes.oneOf(['left', 'center', 'right']),
  children: PropTypes.node.isRequired,
  theme: PropTypes.shape({
    tooltipColor: PropTypes.string,
    tooltipTextColor: PropTypes.string,
  }),
  text: PropTypes.string.isRequired,
};

Tooltip.defaultProps = {
  align: 'left',
  theme: {
    tooltipColor: defaultTheme.tooltipColor,
    tooltipTextColor: defaultTheme.tooltipTextColor,
  },
};

export default Tooltip;
