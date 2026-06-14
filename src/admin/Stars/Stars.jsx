import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import { margins, defaultTheme } from '../theme';

const StyledStars = styled.span`
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  margin-right: ${margins.md};
`;

StyledStars.displayName = 'stars';

const StyledStar = styled.i`
  color: ${({ color }) => color};
  margin-right: .1em;
  cursor: ${({ isEditing }) => (isEditing ? 'pointer' : 'auto')};
`;

StyledStar.displayName = 'star';

const StyledUpdateIcon = styled.i`
  color: ${({ color }) => color};
  margin-left: ${margins.md};
`;

class Stars extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isEditing: false,
      isWaitingForConfirmation: false,
      newRating: 0,
    };
    this.handleEscKeyPress = this.handleEscKeyPress.bind(this);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscKeyPress);
  }

  handleEscKeyPress(e) {
    if (e.keyCode === 27) {
      this.setState({
        isEditing: false,
      });
    }
  }

  handleClick(e) {
    e.stopPropagation();
    const { editable, handleSubmit } = this.props;
    const { newRating, isWaitingForConfirmation } = this.state;
    if (editable && !isWaitingForConfirmation) {
      this.setState(prevState => ({ isEditing: !prevState.isEditing }), () => {
        const { isEditing } = this.state;
        if (isEditing) {
          document.addEventListener('keydown', this.handleEscKeyPress);
        } else {
          this.setState({ isWaitingForConfirmation: true }, () => {
            handleSubmit(newRating, () => this.setState({ isWaitingForConfirmation: false }));
            document.removeEventListener('keydown', this.handleEscKeyPress);
          });
        }
      });
    }
  }

  render() {
    const {
      theme,
      rating,
      marginBottom,
    } = this.props;
    const { isEditing, newRating, isWaitingForConfirmation } = this.state;

    const renderStars = () => {
      const starsArray = [];
      const currentRating = isEditing ? newRating : rating;
      const currentActiveColor = isEditing ? theme.main : theme.gold;
      for (let i = 0; i < 5; i += 1) {
        starsArray.push(
          <StyledStar
            key={`star${i}`}
            className="fa fa-star"
            color={
              i < currentRating
                ? currentActiveColor
                : theme.headingColorLight
            }
            onMouseOver={() => this.setState({ newRating: i + 1 })}
            onFocus={() => this.setState({ newRating: i + 1 })}
            isEditing={isEditing}
          />,
        );
      }
      return starsArray;
    };

    return (
      <StyledStars
        onClick={e => this.handleClick(e)}
        marginBottom={marginBottom}
      >
        {renderStars()}
        {
          isWaitingForConfirmation && (
            <StyledUpdateIcon
              className="fa fa-spinner fa-pulse"
              color={theme.headingColorLight}
            />
          )
        }
      </StyledStars>
    );
  }
}

Stars.propTypes = {
  editable: PropTypes.bool,
  handleSubmit: PropTypes.func,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  rating: PropTypes.number.isRequired,
  theme: PropTypes.shape({
    main: PropTypes.string,
    gold: PropTypes.string,
    headingColorLight: PropTypes.string,
  }),
};

Stars.defaultProps = {
  editable: false,
  handleSubmit: (rating, handleSuccess) => {
    setTimeout(() => handleSuccess(), 5000);
  },
  marginBottom: null,
  theme: {
    main: defaultTheme.main,
    gold: defaultTheme.gold,
    headingColorLight: defaultTheme.headingColorLight,
  },
};

export default Stars;
