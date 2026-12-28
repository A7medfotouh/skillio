import { api } from './api';
import type { Skill, StudentProfile, StudentSkill, UpdateStudentProfileRequest } from '../types/profile.types';

export const profileService = {
  getMyProfile: (token: string) => api.get<StudentProfile>('/StudentProfile/me', token),
  updateMyProfile: (data: UpdateStudentProfileRequest, token: string) =>
    api.put<StudentProfile>('/StudentProfile/me', data, token),
  getSkills: (token: string) => api.get<Skill[]>('/Skills', token),
  getMySkills: (token: string) => api.get<StudentSkill[]>('/StudentSkills/me', token),
  addSkill: (skillId: number, token: string) =>
    api.post<StudentSkill>('/StudentSkills/me', { skillId }, token),
  removeSkill: (skillId: number, token: string) =>
    api.delete<void>(`/StudentSkills/me/${skillId}`, token),
};
