import * as Dialog from '@radix-ui/react-dialog';
import React from 'react';

import { cn } from '../../utils/cn';

export type ModalProps = Dialog.DialogProps;
export type ModalTriggerProps = Dialog.DialogTriggerProps;
export type ModalOverlayProps = Dialog.DialogOverlayProps;
export type ModalContentProps = Dialog.DialogContentProps & {
  portalled?: boolean;
  closeOnOutsideClick?: boolean;
  closeOnEsc?: boolean;
};
export type ModalCloseProps = Dialog.DialogCloseProps;

const Modal = (props: ModalProps) => <Dialog.Root {...props} />;
Modal.displayName = 'Modal';

const ModalTrigger = React.forwardRef<HTMLButtonElement, ModalTriggerProps>(({ className, ...props }, ref) => (
  <Dialog.Trigger ref={ref} className={cn(className)} {...props} />
));
ModalTrigger.displayName = 'ModalTrigger';

const ModalOverlay = React.forwardRef<HTMLDivElement, ModalOverlayProps>(({ className, ...props }, ref) => (
  <Dialog.Overlay ref={ref} className={cn('aolda-modal__overlay', className)} {...props} />
));
ModalOverlay.displayName = 'ModalOverlay';

const ModalContent = React.forwardRef<HTMLDivElement, ModalContentProps>(
  (
    {
      className,
      portalled = true,
      closeOnEsc = true,
      closeOnOutsideClick = true,
      onEscapeKeyDown,
      onPointerDownOutside,
      ...props
    },
    ref,
  ) => {
    const content = (
      <Dialog.Content
        ref={ref}
        className={cn('aolda-modal__content', className)}
        onEscapeKeyDown={(e) => {
          if (!closeOnEsc) e.preventDefault();
          onEscapeKeyDown?.(e);
        }}
        onPointerDownOutside={(e) => {
          if (!closeOnOutsideClick) e.preventDefault();
          onPointerDownOutside?.(e);
        }}
        {...props}
      />
    );
    return portalled ? <Dialog.Portal>{content}</Dialog.Portal> : content;
  },
);
ModalContent.displayName = 'ModalContent';

const ModalClose = React.forwardRef<HTMLButtonElement, ModalCloseProps>(({ className, ...props }, ref) => (
  <Dialog.Close ref={ref} className={cn(className)} {...props} />
));
ModalClose.displayName = 'ModalClose';

export const ModalNamespace = Object.assign(Modal, {
  Trigger: ModalTrigger,
  Overlay: ModalOverlay,
  Content: ModalContent,
  Close: ModalClose,
});
export { ModalNamespace as Modal, ModalTrigger, ModalOverlay, ModalContent, ModalClose };
