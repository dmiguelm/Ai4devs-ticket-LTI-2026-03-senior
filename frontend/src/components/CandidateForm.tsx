import { useForm } from '@mantine/form';
import { TextInput, FileInput, Button, Stack, Paper, Title, Group } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { candidateService } from '../services/api';
import { CandidateFormData } from '../types/candidate';
import { WorkExperienceSection } from './WorkExperienceSection';
import { EducationSection } from './EducationSection';
import { SuccessMessage } from './SuccessMessage';
import { ErrorMessage } from './ErrorMessage';
import { IconUserPlus, IconSend } from '@tabler/icons-react';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cv?: FileList;
  educations: Array<{
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  workExperiences: Array<{
    company: string;
    city: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
}

const isValidDate = (dateString: string): boolean => {
  if (!dateString) return false;
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime()) && dateString.length === 10;
};

const validateDateRange = (startDate: string, endDate: string | undefined): string | null => {
  if (!isValidDate(startDate)) {
    return 'Fecha de inicio inválida';
  }
  if (endDate) {
    if (!isValidDate(endDate)) {
      return 'Fecha de fin inválida';
    }
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end <= start) {
      return 'Fecha de fin debe ser posterior a fecha de inicio';
    }
  }
  return null;
};

export function CandidateForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [candidateName, setCandidateName] = useState('');

  const form = useForm<FormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      cv: undefined,
      educations: [],
      workExperiences: [],
    },
    validateInputOnChange: false,
    validateInputOnBlur: false,
    validate: (values) => {
      const errors: Record<string, string> = {};
      
      if (!values.firstName.trim()) errors.firstName = 'El nombre es requerido';
      if (!values.lastName.trim()) errors.lastName = 'El apellido es requerido';
      if (!/^\S+@\S+$/.test(values.email)) errors.email = 'Email inválido';
      if (!values.phone.trim()) errors.phone = 'El teléfono es requerido';
      if (!values.address.trim()) errors.address = 'La dirección es requerida';
      if (values.educations.length === 0) errors.educations = 'Al menos una formación académica es requerida';
      if (values.workExperiences.length === 0) errors.workExperiences = 'Al menos una experiencia laboral es requerida';
      
      return errors;
    },
  });

  const handleSubmit = async (values: FormValues) => {
    setError(null);

    const validationErrors: string[] = [];

    if (!values.firstName.trim()) validationErrors.push('El nombre es requerido');
    if (!values.lastName.trim()) validationErrors.push('El apellido es requerido');
    if (!/^\S+@\S+$/.test(values.email)) validationErrors.push('El email es inválido');
    if (!values.phone.trim()) validationErrors.push('El teléfono es requerido');
    if (!values.address.trim()) validationErrors.push('La dirección es requerida');
    if (values.educations.length === 0) validationErrors.push('Al menos una formación académica es requerida');
    if (values.workExperiences.length === 0) validationErrors.push('Al menos una experiencia laboral es requerida');

    for (let i = 0; i < values.workExperiences.length; i++) {
      const we = values.workExperiences[i];
      if (!we.company.trim()) {
        validationErrors.push(`La empresa es requerida en experiencia laboral ${i + 1}`);
      }
      if (!we.city.trim()) {
        validationErrors.push(`La ciudad es requerida en experiencia laboral ${i + 1}`);
      }
      if (!we.position.trim()) {
        validationErrors.push(`La posición es requerida en experiencia laboral ${i + 1}`);
      }
      const dateError = validateDateRange(we.startDate, we.endDate);
      if (dateError) {
        validationErrors.push(`${dateError} en experiencia laboral ${i + 1}`);
      }
    }

    for (let i = 0; i < values.educations.length; i++) {
      const edu = values.educations[i];
      if (!edu.institution.trim()) {
        validationErrors.push(`La institución es requerida en educación ${i + 1}`);
      }
      if (!edu.degree.trim()) {
        validationErrors.push(`El título es requerido en educación ${i + 1}`);
      }
      const dateError = validateDateRange(edu.startDate, edu.endDate);
      if (dateError) {
        validationErrors.push(`${dateError} en educación ${i + 1}`);
      }
    }

    if (validationErrors.length > 0) {
      setError(validationErrors[0]);
      return;
    }

    setIsSubmitting(true);

    try {
      const formData: CandidateFormData = {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        cv: values.cv,
        educations: values.educations,
        workExperiences: values.workExperiences,
      };

      await candidateService.create(formData);
      setCandidateName(`${values.firstName} ${values.lastName}`);
      setShowSuccess(true);
      form.reset();
    } catch (err: any) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.response?.data?.errors) {
        const errors = err.response.data.errors as Array<{ msg: string }>;
        setError(errors.map(e => e.msg).join(', '));
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Error al conectar con el servidor');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setShowSuccess(false);
    navigate('/');
  };

  const handleAddAnother = () => {
    setShowSuccess(false);
    form.reset();
  };

  if (showSuccess) {
    return (
      <SuccessMessage
        candidateName={candidateName}
        onClose={handleClose}
        onAddAnother={handleAddAnother}
      />
    );
  }

  return (
    <Paper p="xl" radius="lg" shadow="sm">
      <Title order={2} mb="lg">
        <Group>
          <IconUserPlus size={28} />
          Añadir Nuevo Candidato
        </Group>
      </Title>

      {error && (
        <ErrorMessage message={error} onClose={() => setError(null)} />
      )}

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <Group grow>
            <TextInput
              label="Nombre *"
              placeholder="Nombre del candidato"
              {...form.getInputProps('firstName')}
            />
            <TextInput
              label="Apellido *"
              placeholder="Apellido del candidato"
              {...form.getInputProps('lastName')}
            />
          </Group>

          <Group grow>
            <TextInput
              label="Email *"
              placeholder="email@ejemplo.com"
              type="email"
              {...form.getInputProps('email')}
            />
            <TextInput
              label="Teléfono *"
              placeholder="+34 600 000 000"
              {...form.getInputProps('phone')}
            />
          </Group>

          <TextInput
            label="Dirección *"
            placeholder="Dirección completa"
            {...form.getInputProps('address')}
          />

          <FileInput
            label="CV (PDF o DOCX)"
            placeholder="Seleccionar archivo"
            accept=".pdf,.docx"
            clearable
            description="Opcional"
          />

          <EducationSection form={form} required />

          <WorkExperienceSection form={form} required />

          <Group justify="flex-end" mt="xl">
            <Button variant="light" onClick={() => navigate('/')}>
              Cancelar
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              leftSection={<IconSend size={18} />}
            >
              Guardar Candidato
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}
