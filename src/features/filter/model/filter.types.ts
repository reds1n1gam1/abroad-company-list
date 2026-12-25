import { Country } from "@/src/shared/config/countries";
import { Industry } from "@/src/shared/config/industries";

export interface CompanyFiltersState {
  country: Country | null;
  industry: Industry | null;
  relocationAssistance: boolean;
  visaSponsorship: boolean;
}
