import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COUNTRIES } from "@/src/shared/config/countries";
import { SelectRootChangeEventDetails } from "@base-ui/react";

export type Country = (typeof COUNTRIES)[number]["value"];

interface LocationFilterProps {
  onChange: (value: Country | null) => void;
}

function LocationFilter({ onChange }: LocationFilterProps) {
  return (
    <Select items={COUNTRIES} onValueChange={onChange}>
      <SelectTrigger className="w-full bg-white">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Countries</SelectLabel>
          {COUNTRIES.map((country) => (
            <SelectItem key={country.value} value={country.value}>
              {country.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default LocationFilter;
