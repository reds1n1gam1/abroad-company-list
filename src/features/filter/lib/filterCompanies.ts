import { Company } from "@/src/entities/company/model/company.types";
import { CompanyFiltersState } from "../model/filter.types";

export function filterCompanies(
  companies: Company[],
  filters: CompanyFiltersState,
): Company[] {
  const {
    country,
    industry: filterIndustry,
    visaSponsorship: isVisaSponsorship,
    relocationAssistance: isRelocationAssistance,
  } = filters;

  if (
    !country &&
    !filterIndustry &&
    !isVisaSponsorship &&
    !isRelocationAssistance
  ) {
    return companies;
  }

  return companies.filter(
    ({ countries, industry, visaSponsorship, relocationAssistance }) => {
      const countryCondition = country && countries.includes(country);
      const industryCondition = industry === filterIndustry;
      const visaCondition = visaSponsorship === isVisaSponsorship;
      const relocationCondition =
        relocationAssistance === isRelocationAssistance;

      return !!(
        countryCondition &&
        industryCondition &&
        visaCondition &&
        relocationCondition
      );
    },
  );
}
