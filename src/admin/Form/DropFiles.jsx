import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import InputFileButton from './InputFileButton';

import { margins, defaultTheme } from '../theme';

const StyledDropZone = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 5rem;
  min-height: 300px;
  border-radius: 4px;
  border: ${({ dragOver, theme }) => (dragOver ? `2px solid ${theme.dividerColorLight}` : `2px dotted ${theme.dividerColor}`)};
  background-color: ${({ dragOver, theme }) => (dragOver ? theme.dividerColorLight : theme.cardColor)};
`;

const StyledDropZoneIcon = styled.i`
  font-size: 3rem;
  margin-bottom: ${margins.lg};
  color: ${({ theme }) => theme.main};
`;

const StyledDropZoneTitle = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: ${margins.xl};
  color: ${({ theme }) => theme.headingColor};
`;

class DropFiles extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      dragOver: false,
    };
    this.fileInputHandler = this.fileInputHandler.bind(this);
    this.onDragOver = this.onDragOver.bind(this);
    this.onDragLeave = this.onDragLeave.bind(this);
  }

  onDragOver(e) {
    e.preventDefault();
    this.setState({
      dragOver: true,
    });
  }

  onDragLeave(e) {
    e.preventDefault();
    this.setState({
      dragOver: false,
    });
  }

  fileInputHandler(e) {
    e.preventDefault();
    const { changeHandler } = this.props;
    this.onDragLeave(e);
    if (
      e
      && e.dataTransfer) {
      const dt = e.dataTransfer;
      return changeHandler(dt.files[0]);
    }
    if (
      e
      && e.target.files
      && e.target.files[0]) {
      return changeHandler(e.target.files[0]);
    }
    return null;
  }

  render() {
    const { theme, dragMessage, fileInputTitle } = this.props;
    const { dragOver } = this.state;

    return (
      <StyledDropZone
        theme={theme}
        dragOver={dragOver}
        onDragOver={e => this.onDragOver(e)}
        onDragLeave={e => this.onDragLeave(e)}
        onDrop={e => this.fileInputHandler(e)}
      >
        <StyledDropZoneIcon className="fa fa-cloud-upload-alt fa-fw" theme={theme} />
        <StyledDropZoneTitle theme={theme}>
          {dragMessage}
        </StyledDropZoneTitle>
        <InputFileButton
          onChangeHandler={e => this.fileInputHandler(e)}
          title={fileInputTitle}
        />
      </StyledDropZone>
    );
  }
}

DropFiles.propTypes = {
  changeHandler: PropTypes.func.isRequired,
  dragMessage: PropTypes.string,
  fileInputTitle: PropTypes.string,
  theme: PropTypes.shape({
    dividerColorLight: PropTypes.string,
    dividerColor: PropTypes.string,
    cardColor: PropTypes.string,
    main: PropTypes.string,
    headingColor: PropTypes.string,
  }),
};

DropFiles.defaultProps = {
  dragMessage: 'Drag your file here',
  fileInputTitle: 'Or choose a file',
  theme: {
    dividerColorLight: defaultTheme.dividerColorLight,
    dividerColor: defaultTheme.dividerColor,
    cardColor: defaultTheme.cardColor,
    main: defaultTheme.main,
    headingColor: defaultTheme.headingColor,
  },
};

export default DropFiles;
