import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import ButtonIcon from '../Button/ButtonIcon';

import { defaultTheme, margins } from '../theme';

const StyledCard = styled.div`
  position: relative;
  margin-bottom: ${({ marginBottom }) => margins[marginBottom]};
  margin-right: ${({ marginRight }) => margins[marginRight]};
  border: 1px solid ${({ theme }) => theme.dividerColorLight};
  border-radius: 4px;
`;

const StyledCardHeader = styled.div`
  position: relative;
  display: flex;
  overflow: hidden;
  padding-left: ${({ status }) => (status ? margins.xl : margins.lg)};
  ${({ isExpanded, theme }) => (isExpanded ? `border-bottom: 1px solid ${theme.dividerColorLight}` : null)};
  border-radius: ${({ isExpanded }) => (isExpanded ? '4px 0px 0px 0px' : '4px 0px 0px 4px')};
  align-items: center;
  justify-content: center;
  height: 50px;
`;

const StyledCardHeaderTitle = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.headingColor};
  width: 20%;
  min-width: 200px;
`;

const StyledCardHeaderResume = styled.div`
  flex: 1 1 auto;
  color: ${({ theme }) => theme.headingColorLight};
`;

const StyledCardHeaderToggle = styled.div`
  display: flex;
  align-items: center;
  width: 2.5rem;
`;

const StyledCardStatus = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: .35rem;
  height: 100%;
  background-color: ${({ status, theme }) => theme[status]};
`;

const StyledCardContent = styled.div``;


class ExpendableListCard extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isExpanded: false,
    };
    this.toggleExpandCard = this.toggleExpandCard.bind(this);
  }

  toggleExpandCard() {
    this.setState(prevState => ({
      isExpanded: !prevState.isExpanded,
    }));
  }

  render() {
    const {
      status,
      theme,
      marginBottom,
      marginRight,
      title,
      resume,
      children,
    } = this.props;
    const {
      isExpanded,
    } = this.state;

    return (
      <StyledCard
        marginBottom={marginBottom}
        marginRight={marginRight}
        theme={theme}
      >
        <StyledCardHeader
          status={status}
          isExpanded={isExpanded}
          theme={theme}
        >
          {
            status
              ? (
                <StyledCardStatus
                  status={status}
                  theme={theme}
                />
              )
              : null
          }
          <StyledCardHeaderTitle
            theme={theme}
          >
            {title}
          </StyledCardHeaderTitle>
          <StyledCardHeaderResume
            theme={theme}
          >
            {resume}
          </StyledCardHeaderResume>
          <StyledCardHeaderToggle>
            <ButtonIcon
              marginBottom={null}
              marginRight={null}
              clickHandler={this.toggleExpandCard}
              icon="edit"
            />
          </StyledCardHeaderToggle>
        </StyledCardHeader>
        {
          isExpanded
            ? (
              <StyledCardContent>
                {children}
              </StyledCardContent>
            )
            : null
        }

      </StyledCard>
    );
  }
}

ExpendableListCard.propTypes = {
  marginBottom: PropTypes.oneOf(Object.keys(margins)),
  marginRight: PropTypes.oneOf(Object.keys(margins)),
  status: PropTypes.oneOf(['success', 'warning', 'danger', null]),
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  resume: PropTypes.string,
  theme: PropTypes.shape({
    headingColor: PropTypes.string,
    headingColorLight: PropTypes.string,
    dividerColorLight: PropTypes.string,
    success: PropTypes.string,
    warning: PropTypes.string,
    danger: PropTypes.string,
  }),
};

ExpendableListCard.defaultProps = {
  marginBottom: 'md',
  marginRight: 'md',
  resume: '',
  status: '',
  theme: {
    dividerColorLight: defaultTheme.dividerColorLight,
    headingColor: defaultTheme.headingColor,
    headingColorLight: defaultTheme.headingColorLight,
    success: defaultTheme.success,
    warning: defaultTheme.warning,
    danger: defaultTheme.danger,
  },
};

export default ExpendableListCard;
