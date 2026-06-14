import React from "react";
import { Modal as HeroModal } from "@heroui/react";

export interface ModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  header?: () => React.ReactNode;
  body?: () => React.ReactNode;
  footer?: () => React.ReactNode;
  [key: string]: any;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onOpenChange, header, body, footer, ...props }) => {
  return (
    <HeroModal.Root isOpen={isOpen} onOpenChange={onOpenChange} {...props}>
      <HeroModal.Backdrop>
        <HeroModal.Container>
          <HeroModal.Dialog>
            <HeroModal.CloseTrigger />
            {header && <HeroModal.Header>{header()}</HeroModal.Header>}
            {body && <HeroModal.Body>{body()}</HeroModal.Body>}
            {footer && <HeroModal.Footer>{footer()}</HeroModal.Footer>}
          </HeroModal.Dialog>
        </HeroModal.Container>
      </HeroModal.Backdrop>
    </HeroModal.Root>
  );
};

export default Modal;
