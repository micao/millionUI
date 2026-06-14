import React from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Heading from './Heading';
import ButtonIcon from '../Button/ButtonIcon';
import Body from './Body';

import { defaultTheme, margins } from '../theme';
import Tooltip from '../Tooltip/Tooltip';

const StyledGroup = styled.div`
  margin: 0 ${({ marginRight, marginBottom }) => (`${margins[marginRight]} ${margins[marginBottom]}`)} 0;
  position: relative;
  display: flex;
  flex-direction: column;
`;

const withTooltip = (el, tooltip, theme) => (
  tooltip !== '' ? (
    <Tooltip
      theme={theme}
      text={tooltip}
    >
      {el}
    </Tooltip>
  ) : el
);

const StyledButtonIconContainer = styled.span`
  position: absolute;
  margin-left: .2rem;
  top: -1px;
`;

const DataGroup = (props) => {
  const {
    editableGroup,
    action,
    marginBottom,
    marginRight,
    theme,
    title,
    text,
    tooltip,
  } = props;
  return (
    <StyledGroup
      marginBottom={marginBottom}
      marginRight={marginRight}
    >
      <Heading size={14} light marginBottom="sm">
        {title}
        {
          editableGroup
            ? (
              <StyledButtonIconContainer>
                <ButtonIcon icon="edit" clickHandler={() => action()} size={0.75} />
              </StyledButtonIconContainer>
            )
            : null
        }
      </Heading>
      {
        withTooltip(Array.isArray(text)
          ? text
            .filter(line => (line != null && line.length > 0))
            .map(line => <Body key={v4()} marginBottom="sm" text={line} theme={theme} />)
          : <Body marginBottom="sm" text={text} {...props} />, tooltip, theme)
      }
    </StyledGroup>
  );
};

DataGroup.propTypes = {
  action: PropTypes.func,
  editableGroup: PropTypes.bool,
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  title: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
  ]).isRequired,
  tooltip: PropTypes.string,
  text: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array,
    PropTypes.number,
  ]).isRequired,
  theme: PropTypes.shape({
    bodyColor: PropTypes.string,
    bodyColorLight: PropTypes.string,
    tooltipColor: PropTypes.string,
    tooltipTextColor: PropTypes.string,
  }),
};

DataGroup.defaultProps = {
  action: () => null,
  editableGroup: false,
  marginBottom: 'md',
  marginRight: 'md',
  tooltip: '',
  theme: {
    bodyColor: defaultTheme.bodyColor,
    bodyColorLight: defaultTheme.bodyColorLight,
    tooltipColor: defaultTheme.tooltipColor,
    tooltipTextColor: defaultTheme.tooltipTextColor,
  },
};

export default DataGroup;
