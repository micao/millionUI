import React, { PureComponent } from 'react';
import styled from 'styled-components';

const StyledSelectContainer = styled.form`
  position: absolute;
  z-index: 20;
  display: flex;
  flex-direction: column;
`;

const StyledTextArea = styled.textarea.attrs(() => ({
  rows: 4,
}))`
  top: 100%;
  z-index: 21;
  resize: none;
  background-color: transparent;
  padding: .5rem;
  color: ${({ theme }) => theme.bodyColorLight};
  border: 1px solid ${({ theme }) => theme.dividerColorLight};
  background-color: white;
  border-radius: 4px 4px 0 0;
  border-bottom: 0;
  &:focus {
    outline: none;
  }
`;

const StyledSubmitButton = styled.button`
  padding: .5rem;
  background-color: ${({ theme }) => theme.main};
  color: white;
  border-radius: 0 0 4px 4px;
  border: none;
  cursor: pointer;
  &:hover {
    background-color: ${({ theme }) => theme.mainDark};
  }
`;

class BodySelect extends PureComponent {
  constructor(props) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    const { handleSubmit } = this.props;
    handleSubmit(e.target.text.value);
  }

  render() {
    const { theme, submitTrad } = this.props;
    return (
      <StyledSelectContainer
        onSubmit={this.handleSubmit}
      >
        <StyledTextArea
          theme={theme}
          name="text"
        />
        <StyledSubmitButton
          theme={theme}
          type="submit"
        >
          {submitTrad}
        </StyledSubmitButton>
      </StyledSelectContainer>
    );
  }
}

export default BodySelect;
