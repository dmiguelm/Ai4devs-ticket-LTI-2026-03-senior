export interface WorkExperience {
  id?: number;
  company: string;
  city: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  description?: string;
}

export interface Education {
  id?: number;
  institution: string;
  degree: string;
  startDate: string;
  endDate?: string | null;
  description?: string;
}

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cvPath?: string;
  educations: Education[];
  workExperiences: WorkExperience[];
  createdAt: string;
  updatedAt: string;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cv?: FileList;
  educations: EducationFormData[];
  workExperiences: WorkExperienceFormData[];
}

export interface WorkExperienceFormData {
  company: string;
  city: string;
  position: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface EducationFormData {
  institution: string;
  degree: string;
  startDate: string;
  endDate?: string;
  description?: string;
}
