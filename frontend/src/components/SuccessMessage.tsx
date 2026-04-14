import { Alert, Title, Text, Group, Button } from '@mantine/core';
import { IconCheck, IconArrowLeft } from '@tabler/icons-react';

interface SuccessMessageProps {
  candidateName: string;
  onClose: () => void;
  onAddAnother: () => void;
}

export function SuccessMessage({ candidateName, onClose, onAddAnother }: SuccessMessageProps) {
  return (
    <Alert
      icon={<IconCheck size={24} />}
      title={<Title order={3}>¡Candidato añadido exitosamente!</Title>}
      color="green"
      variant="filled"
      radius="lg"
      p="xl"
    >
      <Text size="lg" mb="lg">
        El candidato <strong>{candidateName}</strong> ha sido registrado en el sistema.
      </Text>
      <Group>
        <Button
          variant="white"
          leftSection={<IconArrowLeft size={18} />}
          onClick={onClose}
        >
          Volver al Dashboard
        </Button>
        <Button
          variant="outline"
          color="green"
          onClick={onAddAnother}
        >
          Añadir otro candidato
        </Button>
      </Group>
    </Alert>
  );
}
