import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Select from './Select';
import Input from './Input';

const StyledPhoneInput = styled.div`
  display: flex;
`;
const StyledSelectContainer = styled.div`
  min-width: 75px;
`;
const StyledInputContainer = styled.div`
  width: 100%;
  padding-left: 1rem;
`;

const PhoneInput = (props) => {
  const {
    name,
    countries,
    countryLabel,
    currentCountry,
    onCountryChange,
    imagePrefix,
    listWidth,
    label,
    maxHeight,
    prefix,
    input,
    meta,
    marginBottom,
  } = props;
  return (
    <StyledPhoneInput>
      <StyledSelectContainer>
        <Select
          input={
            {
              value: currentCountry,
              onChange: onCountryChange,
            }
          }
          label={countryLabel}
          options={countries}
          maxHeight={maxHeight}
          placeholder=""
          listWidth={listWidth}
          imagePrefix={imagePrefix}
          data-test={`${props["data-test"]}-prefix`}
          showValue
          marginBottom={marginBottom}
        />
      </StyledSelectContainer>
      <StyledInputContainer>
        <Input
          name={name}
          label={label}
          input={input}
          prefix={prefix}
          meta={meta}
          data-test={props["data-test"]}
          marginBottom={marginBottom}
        />
      </StyledInputContainer>
    </StyledPhoneInput>
  );
};

PhoneInput.propTypes = {
  name: PropTypes.string,
  countries: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string,
    value: PropTypes.string,
  })).isRequired,
  countryLabel: PropTypes.string.isRequired,
  currentCountry: PropTypes.string.isRequired,
  onCountryChange: PropTypes.func.isRequired,
  label: PropTypes.string,
  maxHeight: PropTypes.number,
  prefix: PropTypes.node,
  input: PropTypes.shape({
    onChange: PropTypes.func,
    value: PropTypes.string,
  }).isRequired,
  meta: PropTypes.shape({
    error: PropTypes.string,
  }).isRequired,
};

PhoneInput.defaultProps = {
  label: undefined,
  prefix: undefined,
  maxHeight: 100,
  name: 'input',
};

export default PhoneInput;
