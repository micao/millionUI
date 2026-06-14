/* eslint no-underscore-dangle: off, import/no-cycle: off */

import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import icons from '../Icon/icons';
import {
  StyledButtonWrapper,
  StyledButton,
  StyledLoadingStripe,
} from './ButtonStyles';
import { defaultTheme, margins } from '../theme';
import ButtonConfirmation from './Components/ButtonConfirmation';

export const buttonsParts = ['Title', 'TitleHover', 'Border', 'BorderHover', 'Background', 'BackgroundHover'];
export const buttonsColors = ['Default', 'Main', 'Cancel', 'Success'];

class Button extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      timerIsActivated: false,
      title: props.title,
      confirmationModalOpen: false,
    };
    this.openConfirmationModal = this.openConfirmationModal.bind(this);
    this.unsetTimer = this.unsetTimer.bind(this);
    this.unsetWaitForSuccess = this.unsetWaitForSuccess.bind(this);
    this.confirmationHandler = this.confirmationHandler.bind(this);
  }

  componentWillUnmount() {
    const { timer } = this.state;
    if (timer) clearInterval(timer);
  }

  onClick() {
    const {
      async,
      disabled,
      confirmation,
      clickHandler,
      timer,
    } = this.props;
    const { timerIsActivated, waitForSuccess, confirmationModalOpen } = this.state;
    if (disabled || !clickHandler || waitForSuccess) return null;

    if (confirmation && !confirmationModalOpen) {
      return this.openConfirmationModal(true);
    }

    if (!timer) {
      if (async) {
        this.setState({ waitForSuccess: true });
        return clickHandler(() => {
          this.unsetWaitForSuccess();
          this.openConfirmationModal(false);
        });
      }
      this.openConfirmationModal(false);
      return clickHandler();
    }

    if (timerIsActivated) {
      this.unsetTimer();
      if (async) {
        this.setState({ waitForSuccess: true });
        return clickHandler(this.unsetWaitForSuccess);
      }
      return clickHandler();
    }
    return this.setTimer();
  }

  setTimer() {
    const { confirmTrad } = this.props;
    this.setState({
      timerIsActivated: true,
      title: confirmTrad,
      timer: setInterval(() => {
        this.unsetTimer();
      }, 5000),
    });
  }

  openConfirmationModal(open) {
    this.setState({ confirmationModalOpen: open });
  }

  unsetTimer() {
    const { title } = this.props;
    const { timer } = this.state;
    clearInterval(timer);
    this.setState({
      timerIsActivated: false,
      waitForSuccess: false,
      title,
      timer: undefined,
    });
  }

  unsetWaitForSuccess() {
    this.setState({ waitForSuccess: false });
  }

  confirmationHandler(confirm) {
    if (confirm) return this.onClick();
    return this.openConfirmationModal(false);
  }

  render() {
    const {
      align,
      confirmation,
      confirmTrad,
      disabled,
      marginBottom,
      marginRight,
      no,
      theme,
      timer,
      icon,
      yes,
    } = this.props;
    const {
      confirmationModalOpen,
      timerIsActivated,
      waitForSuccess,
      title,
    } = this.state;

    // Check if color exists in fallback (default)
    // colors to prevent app crash.
    const color = buttonsColors.includes(this.props.color) ? this.props.color : 'Default';

    return (
      <StyledButtonWrapper
        color={color}
        align={align}
        confirmation={confirmation}
        disabled={disabled}
        marginBottom={marginBottom}
        marginRight={marginRight}
        isWaitingForConfirmation={timerIsActivated}
        theme={theme}
        timer={timer}
        className={disabled || (waitForSuccess || confirmationModalOpen) ? 'disabled' : ''}
      >
        {
          confirmationModalOpen && (
            <ButtonConfirmation
              success={() => this.confirmationHandler(true)}
              cancel={() => this.confirmationHandler(false)}
              isLoading={waitForSuccess}
              yes={yes}
              no={no}
              title={confirmTrad}
              theme={theme}
            />
          )
        }
        {
          waitForSuccess
            ? (
              <StyledLoadingStripe
                theme={theme}
                confirmation={confirmation}
                color={color}
              />
            )
            : null
        }
        <StyledButton
          color={color}
          className={disabled || (waitForSuccess || confirmationModalOpen) ? 'disabled' : ''}
          timer={timer}
          confirmation={confirmation}
          disabled={disabled || confirmationModalOpen}
          isWaitingForSuccess={waitForSuccess}
          isWaitingForConfirmation={timerIsActivated}
          onClick={e => this.onClick(e)}
          theme={theme}
          aria-label={title}
          icon={icon}
          data-test={this.props["data-test"]}
        >
          {icon !== '' && !timerIsActivated ? <i className={`fa fa-${icons[icon]}`} /> : '' }
          {title}
        </StyledButton>
      </StyledButtonWrapper>
    );
  }
}

Button.propTypes = {
  align: PropTypes.oneOf(['end', 'start', 'center']),
  clickHandler: PropTypes.func,
  confirmation: PropTypes.bool,
  async: PropTypes.bool,
  confirmTrad: PropTypes.string,
  color: PropTypes.oneOf(buttonsColors),
  disabled: PropTypes.bool,
  icon: PropTypes.oneOf(['', ...Object.keys(icons)]),
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  theme: PropTypes.shape({
    ...buttonsColors
      .reduce((colorsAcc, color) => (
        {
          ...colorsAcc,
          ...buttonsParts.reduce((partsAcc, type) => (
            {
              ...partsAcc,
              [`button${color}${type}Color`]: PropTypes.string,
            }
          ), {}),
        }
      ), {}),
    buttonConfirmationBoxBackground: PropTypes.string,
    buttonConfirmationBoxLoader: PropTypes.string,
    buttonConfirmationBoxTitle: PropTypes.string,
    buttonBorderRadius: PropTypes.string,
    buttonColor: PropTypes.string,
    buttonConfirmColor: PropTypes.string,
    buttonConfirmColorHover: PropTypes.string,
    buttonConfirmTextColorHover: PropTypes.string,
    buttonConfirmTimerColor: PropTypes.string,
    buttonConfirmTimerHeight: PropTypes.string,
    main: PropTypes.string,
    mainDark: PropTypes.string,
  }),
  yes: PropTypes.string,
  no: PropTypes.string,
  timer: PropTypes.bool,
  title: PropTypes.string.isRequired,
  type: PropTypes.string,
};

Button.defaultProps = {
  async: false,
  align: 'start',
  confirmation: false,
  confirmTrad: 'Confirm ?',
  yes: 'Yes',
  no: 'No',
  color: buttonsColors[0],
  disabled: false,
  icon: '',
  marginBottom: 'md',
  marginRight: 'md',
  theme: {
    ...buttonsColors
      .reduce((colorsAcc, color) => (
        {
          ...colorsAcc,
          ...buttonsParts.reduce((partsAcc, type) => (
            {
              ...partsAcc,
              [`button${color}${type}Color`]: defaultTheme[`button${color}${type}Color`],
            }
          ), {}),
        }
      ), {}),
    buttonConfirmationBoxBackground: defaultTheme.buttonConfirmationBoxBackground,
    buttonConfirmationBoxLoader: defaultTheme.buttonConfirmationBoxLoader,
    buttonConfirmationBoxTitle: defaultTheme.buttonConfirmationBoxTitle,
    buttonBorderRadius: defaultTheme.buttonBorderRadius,
    buttonColor: defaultTheme.buttonColor,
    buttonConfirmColor: defaultTheme.buttonConfirmColor,
    buttonConfirmColorHover: defaultTheme.buttonConfirmColorHover,
    buttonConfirmTextColorHover: defaultTheme.buttonConfirmTextColorHover,
    buttonConfirmTimerColor: defaultTheme.buttonConfirmTimerColor,
    buttonConfirmTimerHeight: defaultTheme.buttonConfirmTimerHeight,
    main: defaultTheme.main,
    mainDark: defaultTheme.mainDark,
  },
  type: '',
  timer: false,
};

export default Button;
