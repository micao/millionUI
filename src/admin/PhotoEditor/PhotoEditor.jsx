import React, { PureComponent } from 'react';
import styled from 'styled-components';
import Cropper from 'cropperjs';
import PropTypes from 'prop-types';
import 'cropperjs/dist/cropper.css';

import { card } from '../theme';
import Toolbar from './components/Toolbar';

import icons from '../Icon/icons';

const StyledEditorWrapper = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: ${card.borderRadius};
  max-width: 950px;
  min-height: 640px;
  width: 100%
`;

const StyledLoader = styled.div`
  position: absolute;
  width: 150px;
  height: 150px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: black;
  border-radius: 8px;
  opacity: 0.7;
  
  i {
    position: relative;
    width: 100%;
    height: 100%;
    ::before {
      display: block;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 2rem;
      position: absolute;
      color: white;
    }
  }
`;

StyledLoader.displayName = 'StyledLoader';

const StyledImg = styled.img`
  max-width: 100%;
  border-radius: 4px;
`;

class PhotoEditor extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: false,
    };
    this.cropper = null;
    this.buttons = () => [
      {
        name: 'zoomIn',
        icon: icons.zoomIn,
        flip: false,
        clickHandler: () => this.cropper.zoom(0.1),
        class: '',
      },
      {
        name: 'zoomOut',
        icon: icons.zoomOut,
        flip: false,
        clickHandler: () => this.cropper.zoom(-0.1),
        class: 'borderBottom',
      },
      {
        name: 'rotateRight',
        icon: icons.rotate,
        flip: false,
        clickHandler: () => this.cropper.rotate(90),
      },
      {
        name: 'rotateLeft',
        icon: icons.rotate,
        flip: true,
        class: 'borderBottom',
        clickHandler: () => this.cropper.rotate(-90),
      },
      {
        name: 'cancel',
        icon: icons.cross,
        color: 'danger',
        clickHandler: () => {
          const { handleCancel } = this.props;
          handleCancel();
        },
      },
      {
        name: 'validate',
        icon: icons.check,
        color: 'success',
        class: 'borderBottom',
        clickHandler: () => {
          const { handleSubmit } = this.props;
          this.setState({ isLoading: true }, () => {
            if (!this.cropper.getCroppedCanvas({ fillColor: '#fff' })) return;
            handleSubmit(this.cropper.getData());
          });
        },
      },
      {
        name: 'undo',
        icon: icons.rewind,
        clickHandler: () => {
          const { handleRestore } = this.props;
          handleRestore();
        },
      },
    ];
  }

  componentDidMount() {
    this.cropper = new Cropper(this.img, ({ checkCrossOrigin: false }));
  }

  componentDidUpdate(prevProps) {
    const { imgUrl } = this.props;
    if (imgUrl !== prevProps.imgUrl) {
      // eslint-disable-next-line
      this.setState({ isLoading: false }, () => {
        this.cropper.destroy();
        this.cropper = new Cropper(this.img, ({ checkCrossOrigin: false }));
      });
    }
  }

  componentWillUnmount() {
    this.cropper.destroy();
  }

  render() {
    const { imgUrl } = this.props;
    const { isLoading } = this.state;
    return (
      <StyledEditorWrapper>
        <Toolbar buttons={this.buttons()} />
        <StyledImg id="image" ref={(el) => { this.img = el; }} src={imgUrl} />
        {
          isLoading && (
            <StyledLoader>
              <i className="fa fa-spinner fa-pulse" />
            </StyledLoader>
          )
        }
      </StyledEditorWrapper>
    );
  }
}

PhotoEditor.propTypes = {
  handleCancel: PropTypes.func.isRequired,
  handleRestore: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  imgUrl: PropTypes.string.isRequired,
};

export default PhotoEditor;
