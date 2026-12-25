import {
  IndustryFilter,
  LocationFilter,
  RelocationSupportSwitch,
  VisaSupportSwitch,
} from "@/src/features/filter";
import { CompanyFiltersState } from "@/src/features/filter/model/filter.types";
import { Search } from "@/src/features/search";

interface FilterBlockProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  setFilters: React.Dispatch<React.SetStateAction<CompanyFiltersState>>;
}

function FilterBlock({
  searchQuery,
  setSearchQuery,
  setFilters,
}: FilterBlockProps) {
  function updateFilter<K extends keyof CompanyFiltersState>(
    key: K,
    value: CompanyFiltersState[K],
  ) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  return (
    <div className="container mx-auto p-4 grid gap-6">
      <div className="grid w-full gap-6 grid-cols-3">
        <Search value={searchQuery} onChange={setSearchQuery} />

        <LocationFilter onChange={(value) => updateFilter("country", value)} />

        <IndustryFilter onChange={(value) => updateFilter("industry", value)} />
      </div>

      <div className="flex items-center justify-start gap-6">
        <RelocationSupportSwitch />

        <VisaSupportSwitch />
      </div>
    </div>
  );
}

export default FilterBlock;
