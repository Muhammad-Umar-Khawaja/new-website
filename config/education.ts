export interface EducationInterface {
  degree: string;
  institution: string;
  duration: string;
  details?: string;
}

export const education: EducationInterface[] = [
  {
    degree: "BS Electrical Engineering",
    institution: "National University of Sciences and Technology (NUST)",
    duration: "Aug 2023 – Sept 2027",
    details: "CGPA: 3.85 | Merit Scholarship | Dean's Honor List (4x)",
  },
  {
    degree: "Higher Secondary (Pre-Engineering)",
    institution: "Hamza (APSACS), Pakistan",
    duration: "2021 – 2023",
  },
];
