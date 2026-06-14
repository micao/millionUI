import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins } from '../theme';

const StyledAvatar = styled.div`
  display: inline-block;
  margin-right: ${margins.lg};
  width: ${props => props.size}px;
  height: ${props => props.size}px;
  border-radius: ${props => props.size}px;
  background-image: url(${props => props.imgUrl});
  background-size: cover;
  background-position: center center;
`;

const Avatar = props => <StyledAvatar size={props.size} imgUrl={props.imgUrl} />;

Avatar.propTypes = {
  size: PropTypes.oneOf([35, 50]),
  imgUrl: PropTypes.string.isRequired,
};

Avatar.defaultProps = {
  size: 35,
};

export default Avatar;
