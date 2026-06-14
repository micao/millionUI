import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";

import { font, margins } from "../theme";

const StyledLink = styled.a`
  margin-left: ${margins.sm};
  font-size: ${font.bodyFontSize};
  color: ${({ theme }) => theme.bodyColorLight};
  transition: .2s;
  cursor: pointer;
  opacity: .5;
  &:hover {
    color: ${({ theme }) => theme.main};
    opacity: 1;
  }
`;

const IconLink = ({ href, title, icon, newTab, theme }) => (
  <StyledLink
    href={href}
    title={title}
    theme={theme}
    rel={newTab ? "noopener noreferrer" : undefined}
    target={newTab ? "_blank" : undefined}
  >
    <i className={`fa fa-${icon}`} />
  </StyledLink>
);

IconLink.propTypes = {
  href: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.string,
  newTab: PropTypes.bool,
  theme: PropTypes.shape({}).isRequired
};

IconLink.defaultProps = {
  icon: "link",
  newTab: false
};

export default IconLink;
