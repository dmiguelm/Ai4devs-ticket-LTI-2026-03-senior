import { Button, Group, TextInput, Textarea, Stack, ActionIcon, Text, Paper } from '@mantine/core';
import { UseFormReturnType } from '@mantine/form';
import { WorkExperienceFormData } from '../types/candidate';
import { IconTrash, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';

interface WorkExperienceSectionProps {
  form: UseFormReturnType<any>;
  required?: boolean;
}

export function WorkExperienceSection({ form, required }: WorkExperienceSectionProps) {
  const experiences = form.values.workExperiences as WorkExperienceFormData[];
  const [expanded, setExpanded] = useState(experiences.length > 0);

  const addExperience = () => {
    form.insertListItem('workExperiences', {
      company: '',
      city: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    });
    setExpanded(true);
  };

  const removeExperience = (index: number) => {
    form.removeListItem('workExperiences', index);
  };

  return (
    <Paper p="md" withBorder>
      <Group justify="space-between" mb="md">
        <Text fw={500} size="lg">Experiencia Laboral{required && ' *'}</Text>
        <Button
          variant="light"
          size="sm"
          leftSection={<IconPlus size={16} />}
          onClick={addExperience}
        >
          Añadir Experiencia
        </Button>
      </Group>

      {experiences.length === 0 && !expanded && (
        <div>
          <Text c="dimmed" ta="center" py="md">
            No hay experiencias laborales añadidas
          </Text>
        </div>
      )}

      {form.errors.workExperiences && (
        <Text c="red" size="sm" ta="center">
          {form.errors.workExperiences}
        </Text>
      )}

      {expanded && experiences.map((_, index) => (
        <Stack key={index} gap="md" mb="md" p="md" style={{ backgroundColor: '#f8f9fa', borderRadius: 8 }}>
          <Group justify="space-between">
            <Text size="sm" fw={500}>Experiencia {index + 1}</Text>
            <ActionIcon
              color="red"
              variant="subtle"
              onClick={() => removeExperience(index)}
            >
              <IconTrash size={18} />
            </ActionIcon>
          </Group>

          <Group grow>
            <TextInput
              label="Empresa *"
              placeholder="Nombre de la empresa"
              {...form.getInputProps(`workExperiences.${index}.company`)}
            />
            <TextInput
              label="Ciudad *"
              placeholder="Ciudad"
              {...form.getInputProps(`workExperiences.${index}.city`)}
            />
          </Group>

          <Group grow>
            <TextInput
              label="Posición *"
              placeholder="Puesto"
              {...form.getInputProps(`workExperiences.${index}.position`)}
            />
          </Group>

          <Group grow>
            <TextInput
              label="Fecha Inicio *"
              type="date"
              {...form.getInputProps(`workExperiences.${index}.startDate`)}
            />
            <TextInput
              label="Fecha Fin"
              type="date"
              description="Opcional"
              {...form.getInputProps(`workExperiences.${index}.endDate`)}
            />
          </Group>

          <Textarea
            label="Descripción"
            placeholder="Funciones, logros, responsabilidades..."
            minRows={3}
            {...form.getInputProps(`workExperiences.${index}.description`)}
          />
        </Stack>
      ))}
    </Paper>
  );
}
