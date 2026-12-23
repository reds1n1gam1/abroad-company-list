export interface Company {
  id: number;
  name: string;
  description: string;
  link?: string;
  technologies: string[];
  logo?: string;

  countries: string[];
  industry: string;

  visaSponsorship?: boolean;
  relocationAssistance?: boolean;
  worldwideRemote?: boolean;
  hiringCountries?: string[];

  createdAt?: string;
  updatedAt?: string;
}
