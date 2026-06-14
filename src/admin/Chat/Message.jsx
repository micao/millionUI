/* eslint-disable no-underscore-dangle */

import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../theme';

const StyledMessage = styled.div`
  position: relative;
  background-color: ${({ theme, left }) => (left ? theme.messageLeftBackground : theme.messageRightBackground)};
  color: ${({ theme, left }) => (left ? theme.messageLeftText : theme.messageRightText)};
  padding: 1em 1.25em;
  margin-bottom: ${({ marginBottom }) => (margins[marginBottom])};
  font-size: 1em;
  border-radius: 8px;
  overflow-wrap: break-word;
  
  &:after {
    position: absolute;
    transform: translateY(99%);
    content: '';
    bottom: 0;
    width: 0;
    height: 0;
    border-left: .5em solid transparent;
    border-right: .5em solid transparent;
    border-top: .5em solid ${({ theme, left }) => (left ? theme.messageLeftBackground : theme.messageRightBackground)};
    ${({ left }) => (left ? 'left: 1rem' : 'right: 1rem')};
  }
  
`;

const Message = ({
  theme,
  message,
  left,
  marginBottom,
}) => (
  <StyledMessage
    theme={theme}
    left={left}
    marginBottom={marginBottom}
  >
    {message}
  </StyledMessage>
);

Message.propTypes = {
  left: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  message: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    messageRightBackground: PropTypes.string.isRequired,
    messageRightText: PropTypes.string.isRequired,
    messageLeftBackground: PropTypes.string.isRequired,
    messageLeftText: PropTypes.string.isRequired,
  }),
};

Message.defaultProps = {
  left: false,
  marginBottom: 'lg',
  theme: {
    messageRightBackground: '#22C1FE',
    messageRightText: '#FFFFFF',
    messageLeftBackground: '#EFEFEF',
    messageLeftText: '#333333',
  },
};

export default Message;
