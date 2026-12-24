"use client";

import { Separator } from "@/components/ui/separator";
import styles from "./HomePage.module.css";
import { FilterBlock } from "@/src/widgets/filter-block";
import { CompanyList } from "@/src/widgets/company-list";
import { companies } from "@/src/entities/company";
import { useState } from "react";
import { searchCompanies } from "@/src/features/search/lib/searchCompanies";

export default function HomePage() {
  const [searchQuery, setSeachQuery] = useState("");

  const filteredCompanies = searchCompanies(companies, searchQuery);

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

      <FilterBlock searchQuery={searchQuery} setSearchQuery={setSeachQuery} />

      <CompanyList companies={filteredCompanies} />
    </div>
  );
}
