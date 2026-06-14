import React from 'react';
import v4 from 'uuid/v4';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import Text from '../Text/Text';

import theme from '../theme';

const StyledStepsList = styled.ul`
  counter-reset: step;
  list-style: none;
  margin-bottom: 1.5rem;
  padding-left: 36px;
`;

const StyledStepsListItem = styled.li`
  position: relative;
  &:not(:last-of-type) {
    margin-bottom: 1rem;
  }
  &:before {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 25px;
    height: 25px;
    position: absolute;
    content: counter(step);
    counter-increment: step;
    margin-top: -2px;
    margin-left: -34px;
    font-size: .875rem;
    border-radius: 25px;
    border: 1px solid ${({ stepsColor }) => theme.colors.solid[stepsColor]};
    color: ${({ stepsColor }) => theme.colors.solid[stepsColor]};
    text-align: center;
    opacity: .7;
    transition: .2s;
  }
  
  &:not(:last-of-type):after {
    position: absolute;
    bottom: -12px;
    margin-left: -22px;
    content: '';
    height: calc(100% - 13px);
    width: 1px;
    background-color: ${({ stepsColor }) => theme.colors.solid[stepsColor]};
    opacity: .2;
  }
  
  &.active {
    &:before {
      background-color: ${({ stepsColor }) => theme.colors.solid[stepsColor]};
      color: ${theme.colors.solid.white};
      opacity: 1;
    }
  }
`;

const StepsList = (props) => {
  const {
    steps,
    stepsColor,
    activeStep,
    activeSteps,
  } = props;
  const isActive = (i) => {
    const index = i + 1;
    return (
      index === activeStep
      || (Array.isArray(activeSteps) && (activeSteps.indexOf(index) !== -1))
    );
  };
  return (
    <StyledStepsList {...props}>
      {
        steps.map((step, index) => (
          <StyledStepsListItem
            key={v4()}
            stepsColor={stepsColor}
            className={isActive(index) ? 'active' : undefined}
          >
            <Text
              size={1}
              dangerouslySetInnerHTML={{ __html: step }}
            />
          </StyledStepsListItem>
        ))
      }
    </StyledStepsList>
  );
};

StepsList.propTypes = {
  activeStep: PropTypes.number,
  activeSteps: PropTypes.arrayOf(PropTypes.number),
  steps: PropTypes.arrayOf(PropTypes.string),
  stepsColor: PropTypes.oneOf(Object.keys(theme.colors.solid)),
};

StepsList.defaultProps = {
  activeStep: null,
  activeSteps: [],
  steps: [''],
  stepsColor: 'green',
};

export default StepsList;
