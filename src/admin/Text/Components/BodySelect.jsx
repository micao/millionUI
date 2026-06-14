import React, { PureComponent } from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';

const StyledSelectContainer = styled.div``;

const StyledIcon = styled.i`
  position: absolute;
  top: 50%;
  z-index: 22;
  font-size: .9rem;
  left: 6px;
  color: ${({ theme }) => theme.dividerColor};
`;

const StyledSearchInput = styled.input`
  padding: 5px 5px 5px 25px;
  position: absolute;
  height: 33px;
  z-index: 21;
  background-color: ${({ theme }) => theme.cardColor};
  padding-bottom: .25rem;
  color: ${({ theme }) => theme.bodyColorLight};
  border: 1px solid ${({ theme }) => theme.dividerColor};
  border-radius: 4px 4px 0 0;
  &:focus {
    outline: none;
  }
`;

const StyledSelectList = styled.ul`
  position: absolute;
  overflow: auto;
  top: calc(150% - 1px);
  z-index: 20;
  list-style: none;
  margin: 0;
  padding: 0;
  background-color: white;
  border-radius: 0 0 4px 4px;
  border: 1px solid ${({ theme }) => theme.dividerColor};
  max-height: 200px;
`;

const StyledSelectListItem = styled.li`
  margin: 0;
  padding: .5rem;
  white-space: nowrap;
  cursor: pointer;
  color: ${({ theme }) => theme.bodyColorLight};
    
  &:not(:last-of-type){
    border-bottom: 1px solid ${({ theme }) => theme.dividerColor};
  }
  
  &:hover {
    background-color: ${({ theme }) => theme.main};
    color: white;
    border-color: ${({ theme }) => theme.main};
  }
  
`;

class BodySelect extends PureComponent {
  constructor(props){
    super(props);
    this.state = {
      searchTerm: '',
    };
    this.handleSelect = this.handleSelect.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
  }

  handleSelect(value) {
    const { handleSelect } = this.props;
    handleSelect(value);
  }

  handleSearchChange(e) {
    this.setState({
      searchTerm: e.target.value,
    });
  }

  render() {
    const {
      selectOptions,
      theme,
      searchTrad,
      text,
    } = this.props;

    const filteredList = selectOptions
      .filter(option => option.label !== text)
      .filter(option => option.label
        .toLowerCase()
        .search(this.state.searchTerm.toLowerCase()) !== -1);

    return (
      <StyledSelectContainer>
        <StyledIcon
          className="fa fa-search fa-fw"
          theme={theme}
        />
        <StyledSearchInput
          value={this.state.searchTerm}
          theme={theme}
          placeholder={searchTrad}
          ref={inputRef => inputRef && inputRef.focus()}
          onChange={this.handleSearchChange}
        />
        {
          filteredList.length > 0
            ? (
              <StyledSelectList
                theme={theme}
              >
                {
                  filteredList
                    .map(option => (
                      <StyledSelectListItem
                        theme={theme}
                        key={v4()}
                        onClick={() => this.handleSelect(option.value)}
                      >
                        {option.label}
                      </StyledSelectListItem>
                    ))
                }
              </StyledSelectList>
            )
            : null
        }
      </StyledSelectContainer>
    );
  }
}

export default BodySelect;
