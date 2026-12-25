export const COUNTRIES = [
  { value: "KZ", label: "Kazakhstan" },
  { value: "DE", label: "Germany" },
  { value: "CY", label: "Cyprus" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
] as const;

export type Country = (typeof COUNTRIES)[number]["value"];