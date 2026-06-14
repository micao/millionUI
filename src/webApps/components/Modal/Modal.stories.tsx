import React, { useState } from 'react';
import { ThemeProvider } from '../ThemeProvider';
import { Modal } from '.';
import { Button } from '../Button';
import { Heading } from '../Heading';
import { Text } from '../Text';

export const ModalDemo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex w-full h-full items-center justify-center">
      <Button onPress={() => setIsModalOpen(true)} color="primary">
        Open Modal
      </Button>
      <Modal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        header={() => (
          <Heading level={4} className="text-center w-full">
            Send a message
          </Heading>
        )}
        body={() => (
          <div className="flex flex-col gap-4">
            <Text className="text-center" size="sm">
              Modal content...
            </Text>
          </div>
        )}
        footer={() => (
          <div className="flex flex-row gap-4 w-full justify-end">
            <Button color="danger" variant="light" onPress={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button color="success" onPress={() => setIsModalOpen(false)}>
              Confirm
            </Button>
          </div>
        )}
      />
    </div>
  );
};

export default {
  title: 'webApps|Layout/Modal',
  decorators: [
    (storyFn: any) => (
      <ThemeProvider>
        <div className="p-8 min-h-screen bg-background text-foreground flex items-center justify-center">
          {storyFn()}
        </div>
      </ThemeProvider>
    ),
  ],
  excludeStories: ['ModalDemo'],
};

export const _Modal = () => <ModalDemo />;
