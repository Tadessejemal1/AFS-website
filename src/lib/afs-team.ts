/**
 * AFS staff shown in the "Our People" section on the About page.
 *
 * To add someone:
 *   1. Put their photo in public/afs/staff/ (e.g. public/afs/staff/abebe.webp).
 *      Portrait photos work best; they are shown in a 4:5 frame.
 *   2. Add a line below with their name, job title and photo path.
 *      nameAm / roleAm are optional Amharic versions.
 *
 * TEAM_PHOTO is the wide group photo shown at the top of the section.
 * The section stays hidden only if there is no group photo and nobody listed.
 */
export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  nameAm?: string;
  roleAm?: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  // { name: "Full Name", role: "Senior Technician", photo: "/afs/staff/full-name.webp" },
];

/** Wide group photo at the top of "Our People" (set to null to hide it). */
export const TEAM_PHOTO: { src: string } | null = {
  src: "/afs/staff/team-workshop-7e.webp",
};

/** Team-culture photo (coffee ceremony) shown under the group photo (null to hide). */
export const TEAM_CEREMONY: { src: string } | null = {
  src: "/afs/staff/team-ceremony.webp",
};
