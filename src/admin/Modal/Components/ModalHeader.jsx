import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

import { defaultTheme, margins } from '../../theme';
import Heading from '../../Text/Heading';

const StyledHeader = styled.div`
  position: relative;
  flex: 0 0 auto;
  padding: ${margins.lg} ${margins.xl};
  border-bottom: 1px solid ${({ theme }) => theme.modalDividerColor};
`;

const StyledModalCloseIcon = styled.i`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 1rem;
  color: ${({ theme }) => theme.modalTextColorLight};
  transition: .2s;
  cursor: pointer;
  &:hover {
    color: ${({ theme }) => theme.modalTextColor};
  }
`;

const ModalHeader = ({ title, theme, closeModal }) => (
  <StyledHeader
    theme={theme}
  >
    <Heading
      size={20}
      marginBottom="null"
    >
      {title}
    </Heading>
    <StyledModalCloseIcon
      onClick={() => closeModal()}
      theme={theme}
      className="fa fa-times fa-fw"
    />
  </StyledHeader>
);

ModalHeader.propTypes = {
  closeModal: PropTypes.func.isRequired,
  theme: PropTypes.shape({
    modalDividerColor: PropTypes.string,
    modalTextColor: PropTypes.string,
    modalTextColorLight: PropTypes.string,
  }),
  title: PropTypes.string.isRequired,
};

ModalHeader.defaultProps = {
  theme: {
    modalDividerColor: defaultTheme.modalDividerColor,
    modalTextColor: defaultTheme.modalTextColor,
    modalTextColorLight: defaultTheme.modalTextColorLight,
  },
};

export default ModalHeader;
