import React, { PureComponent } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Header from './Components/Header';
import ListHeader from './Components/ListHeader';

import { margins, defaultTheme } from '../../../theme';
import List from './Components/List';
import icons from '../../../Icon/icons';

const StyledResultCard = styled.div`
  position: relative;
  z-index: 999;
  border-radius: 4px;
  width: 100%;
  background-color: ${({ theme }) => theme.cardColor};
  padding-top: ${margins.xl};
`;

class ResultCard extends PureComponent {
  render() {
    const {
      results: { results, type, icon },
      resultTrad,
      resultsTrad,
      theme,
      nameTrad,
    } = this.props;
    return (
      <StyledResultCard
        theme={theme}
        onClick={e => e.stopPropagation()}
      >
        <Header
          theme={theme}
          title={type}
          amount={
            `${results.length} ${results.length > 1 ? resultsTrad : resultTrad}`
          }
          icon={icon.toLowerCase()}
        />
        <ListHeader
          theme={theme}
          title={nameTrad}
        />
        <List
          theme={theme}
          results={results}
        />
      </StyledResultCard>
    );
  }
}

ResultCard.propTypes = {
  results: PropTypes.shape({
    type: PropTypes.string.isRequired,
    icon: PropTypes.oneOf(Object.keys(icons)).isRequired,
  }).isRequired,
  resultTrad: PropTypes.string.isRequired,
  resultsTrad: PropTypes.string.isRequired,
  theme: PropTypes.shape({
    cardColor: PropTypes.string.isRequired,
    headingColor: PropTypes.string.isRequired,
    headingColorLight: PropTypes.string.isRequired,
  }).isRequired,
  nameTrad: PropTypes.string.isRequired,
};

export default ResultCard;
