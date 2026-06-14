import React, { PureComponent } from 'react';
import Modal from './Modal';
import Button from '../Button/Button';
import ModalHeader from './Components/ModalHeader';
import ModalToolBar from './Components/ModalToolBar';
import ModalToolBarLinks from './Components/ModalToolBarLinks';
import TextArea from '../Form/TextArea';
import Col from '../Layout/Col';
import Row from '../Layout/Row';
import ModalContent from './Components/ModalContent';

class ModalExample extends PureComponent {
  constructor() {
    super();
    this.state = {
      isOpen: false,
    };
    this.toggleModalView = this.toggleModalView.bind(this);
  }

  toggleModalView() {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen,
    }));
  }

  render() {
    const { isOpen } = this.state;
    return (
      <div>
        {
          isOpen
            ? (
              <Modal
                width={600}
                minHeight={350}
              >
                <ModalHeader
                  title="Envoyer un message"
                  closeModal={this.toggleModalView}
                />
                <ModalToolBar>
                  <ModalToolBarLinks
                    links={[
                      {
                        title: 'Message',
                        action: value => console.log(value),
                        active: false,
                      },
                      {
                        title: 'Joindre un fichier',
                        action: value => console.log(value),
                        active: true,
                      },
                      {
                        title: 'Envoyer',
                        action: value => console.log(value),
                        active: false,
                      },
                    ]}
                  />
                  <Button title="Button" marginBottom={null} marginRight={null} color="main" disabled />
                </ModalToolBar>
                <ModalContent>
                  <Row md-cols={1} lg-cols={1} xl-cols={1} noPadding margin={false}>
                    <Col>
                      <TextArea
                        rows={10}
                        marginRight={null}
                        marginBottom={null}
                        input={{ name: 'comment', value: '' }}
                      />
                    </Col>
                  </Row>
                </ModalContent>
              </Modal>
            )
            : null
        }
        <Button
          title="View modal"
          clickHandler={this.toggleModalView}
        />
      </div>
    );
  }
}

export default ModalExample;
