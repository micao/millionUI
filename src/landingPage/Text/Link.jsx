import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import theme from '../theme';

const StyledLink = styled.div`
  opacity: 0.7;
  cursor: pointer;
  font-weight: 300;
  transition: 0.2s;
  font-size: 1rem;
  color: ${({ color }) => theme.colors.solid[color]};
  margin-bottom: ${({ marginBottom }) => theme.margins[marginBottom]};

  &:hover {
    opacity: 1;
  }
`;

const Link = (props) => {
  const {
    clickHandler,
    text,
    link,
    external,
  } = props;
  return (
    <StyledLink
      onClick={() => { if (clickHandler) clickHandler(); }}
      as={link ? 'a' : undefined}
      href={link}
      rel={external ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {text}
    </StyledLink>
  );
};

Link.propTypes = {
  clickHandler: PropTypes.func,
  text: PropTypes.string.isRequired,
  color: PropTypes.oneOf(Object.keys(theme.colors.solid)),
  marginBottom: PropTypes.oneOf(Object.keys(theme.margins)),
  link: PropTypes.string,
  external: PropTypes.bool,
};

Link.defaultProps = {
  clickHandler: () => null,
  color: 'main',
  marginBottom: '10',
  link: undefined,
  external: false,
};

export default Link;
