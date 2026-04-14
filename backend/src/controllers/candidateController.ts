import { Request, Response } from 'express';
import prisma from '../index';

interface EducationData {
  institution: string;
  degree: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

interface WorkExperienceData {
  company: string;
  city: string;
  position: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

interface CandidateBody {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  educations?: EducationData[];
  workExperiences: WorkExperienceData[];
}

const isValidDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
};

const formatDateForResponse = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const validateDateRange = (startDate: string, endDate: string | undefined, type: string): string | null => {
  if (!isValidDate(startDate)) {
    return `Fecha de inicio de ${type} inválida`;
  }
  if (endDate) {
    if (!isValidDate(endDate)) {
      return `Fecha de fin de ${type} inválida`;
    }
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end <= start) {
      return `La fecha de fin de ${type} debe ser posterior a la fecha de inicio`;
    }
  }
  return null;
};

export const createCandidate = async (req: Request, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, email, phone, address, educations, workExperiences } = req.body as CandidateBody;

    if (!firstName?.trim()) {
      res.status(400).json({ error: 'El nombre es requerido' });
      return;
    }
    if (!lastName?.trim()) {
      res.status(400).json({ error: 'El apellido es requerido' });
      return;
    }
    if (!email?.trim() || !/^\S+@\S+$/.test(email)) {
      res.status(400).json({ error: 'El email es inválido' });
      return;
    }
    if (!phone?.trim()) {
      res.status(400).json({ error: 'El teléfono es requerido' });
      return;
    }
    if (!address?.trim()) {
      res.status(400).json({ error: 'La dirección es requerida' });
      return;
    }
    if (!workExperiences || workExperiences.length === 0) {
      res.status(400).json({ error: 'Al menos una experiencia laboral es requerida' });
      return;
    }

    for (const we of workExperiences) {
      if (!we.company?.trim()) {
        res.status(400).json({ error: 'La empresa es requerida en experiencia laboral' });
        return;
      }
      if (!we.city?.trim()) {
        res.status(400).json({ error: 'La ciudad es requerida en experiencia laboral' });
        return;
      }
      if (!we.position?.trim()) {
        res.status(400).json({ error: 'La posición es requerida en experiencia laboral' });
        return;
      }
      const dateError = validateDateRange(we.startDate, we.endDate, 'experiencia laboral');
      if (dateError) {
        res.status(400).json({ error: dateError });
        return;
      }
    }

    if (educations && educations.length > 0) {
      for (const edu of educations) {
        if (!edu.institution?.trim()) {
          res.status(400).json({ error: 'La institución es requerida en educación' });
          return;
        }
        if (!edu.degree?.trim()) {
          res.status(400).json({ error: 'El título es requerido en educación' });
          return;
        }
        const dateError = validateDateRange(edu.startDate, edu.endDate, 'educación');
        if (dateError) {
          res.status(400).json({ error: dateError });
          return;
        }
      }
    }

    const existingCandidate = await prisma.candidate.findUnique({
      where: { email },
    });

    if (existingCandidate) {
      res.status(409).json({ error: 'Ya existe un candidato con este email' });
      return;
    }

    const cvPath = req.file ? `/uploads/${req.file.filename}` : null;

    const candidate = await prisma.candidate.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        address: address.trim(),
        cvPath,
        educations: educations && educations.length > 0
          ? {
              create: educations.map((edu) => ({
                institution: edu.institution.trim(),
                degree: edu.degree.trim(),
                startDate: new Date(edu.startDate),
                endDate: edu.endDate ? new Date(edu.endDate) : null,
                description: edu.description?.trim() || null,
              })),
            }
          : undefined,
        workExperiences: {
          create: workExperiences.map((we) => ({
            company: we.company.trim(),
            city: we.city.trim(),
            position: we.position.trim(),
            startDate: new Date(we.startDate),
            endDate: we.endDate ? new Date(we.endDate) : null,
            description: we.description?.trim() || null,
          })),
        },
      },
      include: {
        educations: true,
        workExperiences: true,
      },
    });

    res.status(201).json({
      message: 'Candidato creado exitosamente',
      candidate,
    });
  } catch (error) {
    console.error('Error creating candidate:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

export const getCandidates = async (_req: Request, res: Response): Promise<void> => {
  try {
    const candidates = await prisma.candidate.findMany({
      include: {
        educations: true,
        workExperiences: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(candidates);
  } catch (error) {
    console.error('Error fetching candidates:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCandidateById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const candidate = await prisma.candidate.findUnique({
      where: { id: parseInt(id) },
      include: {
        educations: true,
        workExperiences: true,
      },
    });

    if (!candidate) {
      res.status(404).json({ error: 'Candidate not found' });
      return;
    }

    res.json(candidate);
  } catch (error) {
    console.error('Error fetching candidate:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteCandidate = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const candidate = await prisma.candidate.findUnique({
      where: { id: parseInt(id) },
    });

    if (!candidate) {
      res.status(404).json({ error: 'Candidate not found' });
      return;
    }

    await prisma.candidate.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    console.error('Error deleting candidate:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
