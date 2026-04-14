import { Button, Group, TextInput, Textarea, Stack, ActionIcon, Text, Paper } from '@mantine/core';
import { UseFormReturnType } from '@mantine/form';
import { EducationFormData } from '../types/candidate';
import { IconTrash, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';

interface EducationSectionProps {
  form: UseFormReturnType<any>;
  required?: boolean;
}

export function EducationSection({ form, required }: EducationSectionProps) {
  const educations = form.values.educations as EducationFormData[];
  const [expanded, setExpanded] = useState(educations.length > 0);

  const addEducation = () => {
    form.insertListItem('educations', {
      institution: '',
      degree: '',
      startDate: '',
      endDate: '',
      description: '',
    });
    setExpanded(true);
  };

  const removeEducation = (index: number) => {
    form.removeListItem('educations', index);
  };

  return (
    <Paper p="md" withBorder>
      <Group justify="space-between" mb="md">
        <Text fw={500} size="lg">Educación{required && ' *'}</Text>
        <Button
          variant="light"
          size="sm"
          leftSection={<IconPlus size={16} />}
          onClick={addEducation}
        >
          Añadir Educación
        </Button>
      </Group>

      {educations.length === 0 && !expanded && (
        <div>
          <Text c="dimmed" ta="center" py="md">
            No hay formación académica añadida
          </Text>
        </div>
      )}

      {form.errors.educations && (
        <Text c="red" size="sm" ta="center">
          {form.errors.educations}
        </Text>
      )}

      {expanded && educations.map((_, index) => (
        <Stack key={index} gap="md" mb="md" p="md" style={{ backgroundColor: '#f8f9fa', borderRadius: 8 }}>
          <Group justify="space-between">
            <Text size="sm" fw={500}>Formación {index + 1}</Text>
            <ActionIcon
              color="red"
              variant="subtle"
              onClick={() => removeEducation(index)}
            >
              <IconTrash size={18} />
            </ActionIcon>
          </Group>

          <Group grow>
            <TextInput
              label="Institución *"
              placeholder="Nombre de la institución"
              {...form.getInputProps(`educations.${index}.institution`)}
            />
            <TextInput
              label="Título/Grado *"
              placeholder="Título obtenido"
              {...form.getInputProps(`educations.${index}.degree`)}
            />
          </Group>

          <Group grow>
            <TextInput
              label="Fecha Inicio *"
              type="date"
              {...form.getInputProps(`educations.${index}.startDate`)}
            />
            <TextInput
              label="Fecha Fin"
              type="date"
              description="Opcional"
              {...form.getInputProps(`educations.${index}.endDate`)}
            />
          </Group>

          <Textarea
            label="Descripción"
            placeholder="Detalles de la formación..."
            minRows={2}
            {...form.getInputProps(`educations.${index}.description`)}
          />
        </Stack>
      ))}
    </Paper>
  );
}
