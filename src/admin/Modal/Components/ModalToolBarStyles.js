import styled from 'styled-components';
import { margins } from '../../theme';

const StyledModalToolBar = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  position: relative;
  padding: ${margins.lg} ${margins.xl};
  border-bottom: 1px solid ${({ theme }) => theme.modalDividerColor};
`;

/* eslint-disable import/prefer-default-export */
export {
  StyledModalToolBar,
};
/* eslint-enable import/prefer-default-export */
