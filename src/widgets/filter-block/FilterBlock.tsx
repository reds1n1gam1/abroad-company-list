import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { IndustryFilter, LocationFilter } from "@/src/features/filter";
import { Search } from "@/src/features/search";
import { Button } from "@base-ui/react";
import {
  IconCreditCard,
  IconLogout,
  IconSettings,
  IconUser,
} from "@tabler/icons-react";

interface FilterBlockProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

function FilterBlock({ searchQuery, setSearchQuery }: FilterBlockProps) {
  return (
    <div className="container mx-auto p-4">
      <div className="grid w-full gap-6 grid-cols-3">
        <Search value={searchQuery} onChange={setSearchQuery} />

        <LocationFilter />

        <IndustryFilter />
      </div>
    </div>
  );
}

export default FilterBlock;
