import { Company } from "@/src/entities/company/model/company.types";

export function searchCompanies(
  companies: Company[],
  query: string,
): Company[] {
  const normalizeQuery = query.trim();

  if (!normalizeQuery) {
    return companies;
  }

  return companies.filter(({ name }) => {
    return name.toLowerCase().includes(normalizeQuery);
  });
}
