import styled from 'styled-components';

const StyledLinksContainer = styled.div`
  flex: 1 1 auto;
`;

const StyledLink = styled.span`
  margin-right: 1rem;
  color: ${({ active, theme }) => (active ? theme.modalTextColor : theme.modalTextColorLight)};
  transition: .2s;
  font-size: .875rem;
  cursor: ${({ active }) => (active ? 'auto' : 'pointer')};
  
  &:hover {
    color: ${({ theme }) => theme.modalTextColor};
  }
`;

const StyledActiveLinkMarker = styled.div`
  position: absolute;
  bottom: 0;
  height: 5px;
  width: 100px;
  transition: .2s;
  border-radius: 2px 2px 0 0;
  background-color: ${({ theme }) => theme.main};
`;

export {
  StyledLink, StyledActiveLinkMarker, StyledLinksContainer,
};
