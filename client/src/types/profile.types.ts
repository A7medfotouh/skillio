export interface StudentProfile {
  userId: string;
  firstName: string;
  lastName: string;
  academicYear: number | null;
  faculty: string | null;
  university: string | null;
  bio: string | null;
  photoPath: string | null;
  linkedInUrl: string | null;
  gitHubUrl: string | null;
  mainTrackId: number | null;
  mainTrackName: string | null;
  updatedAt: string | null;
}

export type UpdateStudentProfileRequest = Pick<
  StudentProfile,
  'academicYear' | 'faculty' | 'university' | 'bio' | 'linkedInUrl' | 'gitHubUrl' | 'mainTrackId'
>;

export interface Skill {
  id: number;
  name: string;
  category: string | null;
}

export interface StudentSkill {
  skillId: number;
  skillName: string;
  category: string | null;
}
