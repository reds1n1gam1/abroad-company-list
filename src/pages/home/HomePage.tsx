"use client";

import { Separator } from "@/components/ui/separator";
import styles from "./HomePage.module.css";
import { FilterBlock } from "@/src/widgets/filter-block";
import { CompanyList } from "@/src/widgets/company-list";
import { companies } from "@/src/entities/company";
import { useState } from "react";
import { searchCompanies } from "@/src/features/search/lib/searchCompanies";
import { DEFAULT_FILTERS } from "@/src/features/filter/config/defaultFilters";
import { CompanyFiltersState } from "@/src/features/filter/model/filter.types";
import { CompanySortBy } from "@/src/features/sort/model/sort.types";
import { filterCompanies } from "@/src/features/filter/lib/filterCompanies";
import { sortCompanies } from "@/src/features/sort/lib/sortCompanies";

export default function HomePage() {
  const [searchQuery, setSeachQuery] = useState("");

  const [filters, setFilters] = useState<CompanyFiltersState>(DEFAULT_FILTERS);

  const [sortBy, setSortBy] = useState<CompanySortBy>("name-asc");

  const searchedCompanies = searchCompanies(companies, searchQuery);
  const filteredCompanies = filterCompanies(searchedCompanies, filters);
  const sortedCompanies = sortCompanies(filteredCompanies, sortBy);

  return (
    <div className={styles.homeContainer + " container-fluid"}>
      <div className={styles.homeTitle}>
        <p className="text-8xl font-700 uppercase ">Find your next company</p>
        <p className="text-2xl font-700">
          Explore companies around the world, discover their tech stacks and
          visit their career pages to find your next opportunity.
        </p>
        <Separator className="bg-black" />
      </div>

      <FilterBlock
        searchQuery={searchQuery}
        setSearchQuery={setSeachQuery}
        setFilters={setFilters}
      />

      <CompanyList companies={sortedCompanies} />
    </div>
  );
}
