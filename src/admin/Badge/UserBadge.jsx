import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

import { margins, defaultTheme } from '../theme';

const StyledUserBadge = styled.span`
  padding: .15em .45em;
  margin-right: ${margins.md};
  border-radius: .2rem;
  color: ${({ theme, color }) => theme[color]};
  border: 1px solid ${({ theme, color }) => theme[color]};
  font-size: .75rem;
`;

const UserBadge = ({ theme, color, title }) => (
  <StyledUserBadge theme={theme} color={color}>
    {title}
  </StyledUserBadge>
);

UserBadge.propTypes = {
  theme: PropTypes.shape({
    gold: PropTypes.string,
    success: PropTypes.string,
  }),
  title: PropTypes.string.isRequired,
  color: PropTypes.oneOf(['success', 'gold']),
};

UserBadge.defaultProps = {
  color: 'gold',
  theme: {
    gold: defaultTheme.gold,
    success: defaultTheme.success,
  },
};

export default UserBadge;
