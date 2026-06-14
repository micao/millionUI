import React, { PureComponent, Fragment } from 'react';

import Button from '../Button/Button';
import Notification from './Notification';
import Input from '../Form/Input';
import Radio from '../Form/Radio';

class NotificationDemo extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      notification: {
        type: 'success',
        message: '',
        newNotification: false,
      },
      nextMessage: '',
    };
  }

  render() {
    const { notification, notification: { type }, nextMessage } = this.state;
    return (
      <Fragment>
        <Notification
          notification={notification}
          stopNotification={() => this.setState(prev => ({
            notification: { ...prev.notification, newNotification: false },
          }))}
        />
        <Input
          label="Message"
          name="message"
          input={{ value: nextMessage, name: 'message' }}
          onChangeHandler={value => this.setState({ nextMessage: value })}
          marginBottom="lg"
        />
        <Radio
          label="Notification type"
          options={[{ label: 'Success', value: 'success' }, { label: 'Error', value: 'error' }, { label: 'Warning', value: 'warning' }]}
          name="Type"
          input={{
            onChange: value =>
              this.setState(prev => ({ notification: { ...prev.notification, type: value } })),
            value: type,
          }}
        />
        <Button
          clickHandler={() => this.setState(prev => ({
            notification: {
              ...prev.notification,
              message: prev.nextMessage,
              newNotification: true,
            },
          }))}
          title="Afficher une notification"
        />
      </Fragment>
    );
  }
}

export default NotificationDemo;
