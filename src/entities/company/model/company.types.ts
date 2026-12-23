export interface Company {
  id: string;
  name: string;
  description: string;
  careersUrl?: string;
  technologies: string[];
  website: string;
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
