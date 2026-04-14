import { Alert } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

interface ErrorMessageProps {
  message: string;
  onClose: () => void;
}

export function ErrorMessage({ message, onClose }: ErrorMessageProps) {
  return (
    <Alert
      icon={<IconAlertCircle size={24} />}
      title="Error"
      color="red"
      variant="filled"
      radius="lg"
      withCloseButton
      onClose={onClose}
    >
      {message}
    </Alert>
  );
}
