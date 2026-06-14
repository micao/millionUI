import React, { useState, Fragment } from 'react';
import PropTypes from 'prop-types';

import NavigationMobileBackdrop  from './Mobile/Backdrop';
import NavigationMobileContainer from './Mobile/Container';
import NavigationMobileHamburger from './Mobile/HamburgerButton';
import NavigationMobileDropdown from './Mobile/Dropdown';

const MobileNavigation = ({ children, isMin }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <NavigationMobileContainer>
      <NavigationMobileHamburger
        clickHandler={() => setIsOpen(true)}
        isOpen={isOpen}
        isMin={isMin}
      />
      { isOpen && (
        <Fragment>
          <NavigationMobileBackdrop clickHandler={() => setIsOpen(false)} />
          <NavigationMobileDropdown close={() => setIsOpen(false)}>
            {children}
          </NavigationMobileDropdown>
        </Fragment>
      )}

    </NavigationMobileContainer>
  );
};

MobileNavigation.propTypes = {
  children: PropTypes.node.isRequired,
  isMin: PropTypes.bool,
};

MobileNavigation.defaultProps = {
  isMin: false,
};

export default MobileNavigation;
