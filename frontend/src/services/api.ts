import axios from 'axios';
import { Candidate, CandidateFormData } from '../types/candidate';

const API_URL = 'http://localhost:3010/api';

export const candidateService = {
  async getAll(): Promise<Candidate[]> {
    const response = await axios.get(`${API_URL}/candidates`);
    return response.data;
  },

  async getById(id: number): Promise<Candidate> {
    const response = await axios.get(`${API_URL}/candidates/${id}`);
    return response.data;
  },

  async create(formData: CandidateFormData): Promise<{ message: string; candidate: Candidate }> {
    const payload = new FormData();
    payload.append('firstName', formData.firstName);
    payload.append('lastName', formData.lastName);
    payload.append('email', formData.email);
    payload.append('phone', formData.phone);
    payload.append('address', formData.address);
    if (formData.cv && formData.cv.length > 0) {
      payload.append('cv', formData.cv[0]);
    }
    if (formData.educations.length > 0) {
      payload.append('educations', JSON.stringify(formData.educations));
    }
    if (formData.workExperiences.length > 0) {
      payload.append('workExperiences', JSON.stringify(formData.workExperiences));
    }

    const response = await axios.post(`${API_URL}/candidates`, payload, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/candidates/${id}`);
  },
};
