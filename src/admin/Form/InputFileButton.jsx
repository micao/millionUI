import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

import Button from '../Button/Button';
import { defaultTheme, margins } from '../theme';

const FileInputStyles = {
  width: '0.1px',
  height: '0.1px',
  opacity: '0',
  overflow: 'hidden',
  position: 'absolute',
  zIndex: '-1',
};

class InputFileButton extends PureComponent {
  constructor(props) {
    super(props);
    this.triggerFileInput = this.triggerFileInput.bind(this);
  }

  triggerFileInput() {
    this.fileInput.click();
  }

  render() {
    const {
      align,
      marginBottom,
      marginRight,
      onChangeHandler,
      theme,
      title,
    } = this.props;
    return (
      <React.Fragment>
        <input
          type="file"
          style={FileInputStyles}
          ref={(input) => { this.fileInput = input; }}
          onChange={e => onChangeHandler(e)}
        />
        <Button
          marginBottom={marginBottom}
          marginRight={marginRight}
          clickHandler={this.triggerFileInput}
          title={title}
          theme={theme}
          align={align}
        />
      </React.Fragment>
    );
  }
}

InputFileButton.propTypes = {
  align: PropTypes.oneOf(['start', 'end', 'center']),
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  onChangeHandler: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    buttonBorderRadius: PropTypes.string,
    buttonColor: PropTypes.string,
    buttonConfirmColor: PropTypes.string,
    buttonConfirmColorHover: PropTypes.string,
    buttonConfirmTextColorHover: PropTypes.string,
    buttonConfirmTimerColor: PropTypes.string,
    buttonConfirmTimerHeight: PropTypes.string,
  }),
};

InputFileButton.defaultProps = {
  align: 'center',
  marginBottom: undefined,
  marginRight: undefined,
  theme: {
    buttonBorderRadius: defaultTheme.buttonBorderRadius,
    buttonColor: defaultTheme.buttonColor,
    buttonConfirmColor: defaultTheme.buttonConfirmColor,
    buttonConfirmColorHover: defaultTheme.buttonConfirmColorHover,
    buttonConfirmTextColorHover: defaultTheme.buttonConfirmTextColorHover,
    buttonConfirmTimerColor: defaultTheme.buttonConfirmTimerColor,
    buttonConfirmTimerHeight: defaultTheme.buttonConfirmTimerHeight,
  },
};

export default InputFileButton;
