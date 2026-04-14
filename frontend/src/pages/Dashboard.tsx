import { useEffect, useState } from 'react';
import { Container, Title, Button, Card, Text, Group, Stack, Badge, Loader, Center, Modal, TextInput } from '@mantine/core';
import { IconUserPlus, IconSearch, IconMail, IconPhone } from '@tabler/icons-react';
import { candidateService } from '../services/api';
import { Candidate } from '../types/candidate';

interface DashboardProps {
  onAddCandidate: () => void;
}

export function Dashboard({ onAddCandidate }: DashboardProps) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      const data = await candidateService.getAll();
      setCandidates(data);
    } catch (error) {
      console.error('Error loading candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCandidates = candidates.filter(candidate =>
    `${candidate.firstName} ${candidate.lastName} ${candidate.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Center h="50vh">
        <Loader size="lg" />
      </Center>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Group justify="space-between" mb="xl">
        <Title order={1}>Panel de Candidatos</Title>
        <Button
          size="lg"
          leftSection={<IconUserPlus size={20} />}
          onClick={onAddCandidate}
        >
          Añadir Candidato
        </Button>
      </Group>

      <TextInput
        placeholder="Buscar por nombre, apellido o email..."
        leftSection={<IconSearch size={18} />}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.currentTarget.value)}
        mb="xl"
        size="md"
      />

      {filteredCandidates.length === 0 ? (
        <Card p="xl" withBorder radius="lg" ta="center">
          <Text c="dimmed" size="lg">
            {searchTerm
              ? 'No se encontraron candidatos que coincidan con la búsqueda'
              : 'No hay candidatos registrados todavía'}
          </Text>
          {!searchTerm && (
            <Button
              mt="md"
              variant="light"
              leftSection={<IconUserPlus size={18} />}
              onClick={onAddCandidate}
            >
              Añadir el primer candidato
            </Button>
          )}
        </Card>
      ) : (
        <Stack gap="md">
          {filteredCandidates.map((candidate) => (
            <Card key={candidate.id} p="lg" radius="lg" withBorder shadow="sm">
              <Group justify="space-between">
                <div>
                  <Text fw={600} size="xl">
                    {candidate.firstName} {candidate.lastName}
                  </Text>
                  <Group gap="lg" mt="xs">
                    <Group gap={6}>
                      <IconMail size={16} style={{ color: 'var(--mantine-color-dimmed)' }} />
                      <Text size="sm" c="dimmed">{candidate.email}</Text>
                    </Group>
                    <Group gap={6}>
                      <IconPhone size={16} style={{ color: 'var(--mantine-color-dimmed)' }} />
                      <Text size="sm" c="dimmed">{candidate.phone}</Text>
                    </Group>
                  </Group>
                </div>
                <Stack align="flex-end" gap={6}>
                  <Badge size="lg" variant="light">
                    {candidate.workExperiences.length} experiencia{candidate.workExperiences.length !== 1 ? 's' : ''}
                  </Badge>
                  <Button
                    variant="subtle"
                    size="xs"
                    onClick={() => setSelectedCandidate(candidate)}
                  >
                    Ver detalles
                  </Button>
                </Stack>
              </Group>
            </Card>
          ))}
        </Stack>
      )}

      <Modal
        opened={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        title={<Title order={3}>{selectedCandidate?.firstName} {selectedCandidate?.lastName}</Title>}
        size="lg"
        radius="lg"
      >
        {selectedCandidate && (
          <Stack gap="md">
            <div>
              <Text fw={500} size="sm" c="dimmed">Email</Text>
              <Text>{selectedCandidate.email}</Text>
            </div>
            <div>
              <Text fw={500} size="sm" c="dimmed">Teléfono</Text>
              <Text>{selectedCandidate.phone}</Text>
            </div>
            <div>
              <Text fw={500} size="sm" c="dimmed">Dirección</Text>
              <Text>{selectedCandidate.address}</Text>
            </div>

            <div>
              <Text fw={500} size="sm" c="dimmed" mb="sm">Educación</Text>
              {selectedCandidate.educations.length === 0 ? (
                <Text c="dimmed" fs="italic">Sin formación académica registrada</Text>
              ) : (
                <Stack gap="sm">
                  {selectedCandidate.educations.map((edu, idx) => (
                    <Card key={idx} p="sm" withBorder radius="md" bg="gray.0">
                      <Group justify="space-between" mb={4}>
                        <Text fw={600}>{edu.degree}</Text>
                        <Text size="xs" c="dimmed">
                          {new Date(edu.startDate).toLocaleDateString()} - 
                          {edu.endDate ? new Date(edu.endDate).toLocaleDateString() : 'Actual'}
                        </Text>
                      </Group>
                      <Text size="sm" c="dimmed">{edu.institution}</Text>
                      {edu.description && (
                        <Text size="sm" mt="xs">{edu.description}</Text>
                      )}
                    </Card>
                  ))}
                </Stack>
              )}
            </div>

            <div>
              <Text fw={500} size="sm" c="dimmed" mb="sm">Experiencia Laboral</Text>
              <Stack gap="sm">
                {selectedCandidate.workExperiences.map((exp, idx) => (
                  <Card key={idx} p="sm" withBorder radius="md" bg="gray.0">
                    <Group justify="space-between" mb={4}>
                      <Text fw={600}>{exp.position}</Text>
                      <Text size="xs" c="dimmed">
                        {new Date(exp.startDate).toLocaleDateString()} - 
                        {exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'Presente'}
                      </Text>
                    </Group>
                    <Text size="sm" c="dimmed">{exp.company} - {exp.city}</Text>
                    {exp.description && (
                      <Text size="sm" mt="xs">{exp.description}</Text>
                    )}
                  </Card>
                ))}
              </Stack>
            </div>
          </Stack>
        )}
      </Modal>
    </Container>
  );
}
