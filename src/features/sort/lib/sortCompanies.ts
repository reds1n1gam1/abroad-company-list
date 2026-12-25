import { Company } from "@/src/entities/company/model/company.types";
import { CompanySortBy } from "../model/sort.types";

export function sortCompanies(
  companies: Company[],
  sortBy: CompanySortBy,
): Company[] {
  if (!sortBy) {
    return companies;
  }

  if (sortBy === "name-asc") {
    return companies.sort((a, b) => {
      if (a.name < b.name) {
        return -1;
      }

      if (a.name > b.name) {
        return 1;
      }

      return 0;
    });
  }

  if (sortBy === "name-desc") {
    return companies
      .sort((a, b) => {
        if (a.name < b.name) {
          return -1;
        }

        if (a.name > b.name) {
          return 1;
        }

        return 0;
      })
      .reverse();
  }

  return companies;
}
