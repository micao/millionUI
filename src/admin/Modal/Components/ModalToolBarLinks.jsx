import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { StyledLink, StyledActiveLinkMarker, StyledLinksContainer } from './ModalToolBarLinksStyles';

import { defaultTheme } from '../../theme';

class ModalToolBarLinks extends PureComponent {
  constructor(props) {
    super(props);
    this.domElements = {};
    this.activeLinkMarker = null;
    this.moveLinkMarker = this.moveLinkMarker.bind(this);
  }

  componentDidMount() {
    this.moveLinkMarker();
  }

  componentDidUpdate() {
    this.moveLinkMarker();
  }

  moveLinkMarker() {
    const { links } = this.props;
    links
      .filter(link => link.active)
      .forEach((link) => {
        this.activeLinkMarker.style.left = `${this.domElements[link.title].offsetLeft}px`;
        this.activeLinkMarker.style.width = `${this.domElements[link.title].offsetWidth}px`;
      });
  }

  render() {
    const { theme, links } = this.props;
    return (
      <StyledLinksContainer>
        {
          links
            .map(link => (
              <StyledLink
                theme={theme}
                key={link.title}
                ref={el => this.domElements[link.title] = el}
                active={link.active}
                onClick={() => link.action()}
              >
                {link.title}
              </StyledLink>
            ))
        }
        <StyledActiveLinkMarker
          theme={theme}
          ref={el => this.activeLinkMarker = el}
        />
      </StyledLinksContainer>
    );
  }
}

ModalToolBarLinks.propTypes = {
  links: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
    active: PropTypes.bool,
  })).isRequired,
  theme: PropTypes.shape({
    main: PropTypes.string,
    modalTextColor: PropTypes.string,
    modalTextColorLight: PropTypes.string,
  }),
};

ModalToolBarLinks.defaultProps = {
  theme: {
    main: defaultTheme.main,
    modalTextColor: defaultTheme.modalTextColor,
    modalTextColorLight: defaultTheme.modalTextColorLight,
  },
};

export default ModalToolBarLinks;
