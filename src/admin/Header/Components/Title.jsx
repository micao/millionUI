import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Heading from '../../Text/Heading';

import { defaultTheme } from '../../theme';

const StyledHeaderTitleContainer = styled.div`
  display: flex;
  height: 100%;
  align-items: center;
`;

const HeaderTitle = ({ theme, title }) => (
  <StyledHeaderTitleContainer theme={theme}>
    <Heading
      theme={theme}
      size={20}
      light
      caps
      marginBottom={null}
    >
      {title}
    </Heading>
  </StyledHeaderTitleContainer>
);

HeaderTitle.propTypes = {
  theme: PropTypes.shape({
    headingColorLight: PropTypes.string,
  }),
  title: PropTypes.string.isRequired,
};

HeaderTitle.defaultProps = {
  theme: {
    headingColorLight: defaultTheme.headingColorLight,
  },
};

export default HeaderTitle;
