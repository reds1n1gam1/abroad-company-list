export const INDUSTRIES = [
  { value: "fintech", label: "Fintech" },
  { value: "gaming", label: "Gaming" },
  { value: "software", label: "Software Development" },
  { value: "education", label: "Education" },
  { value: "healthcare", label: "Healthcare" },
] as const;

export type Industry = (typeof INDUSTRIES)[number]["value"];