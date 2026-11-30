import type { AchievementsData, ArchiveProject } from '../types';

/**
 * Achievements data structure with empty arrays reserved for future additions.
 * Will only render categories when items are populated.
 */
export const achievements: AchievementsData = {
  hackathons: [],
  publications: [],
  conferences: [],
  technicalAwards: [],
  openSource: []
};

/**
 * Project archive for additional projects.
 * Kept empty initially per instructions until real project information is provided.
 */
export const archiveProjects: ArchiveProject[] = [];
