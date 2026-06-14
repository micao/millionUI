import React, { PureComponent } from 'react';

import theme from '../../theme';

export default (ComposedComponent) => {
  class ThemedComponent extends PureComponent {
    render() {
      return (
        <ComposedComponent
          theme={theme}
          {...this.props}
        />
      );
    }
  }

  return ThemedComponent;
};
