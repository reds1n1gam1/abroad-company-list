import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { INDUSTRIES } from "@/src/shared/config/industries";

type Industry = (typeof INDUSTRIES)[number]['value']

interface IndustryFilterProps {
  onChange: (
    value: Industry | null
  ) => void;
}

function IndustryFilter({ onChange }: IndustryFilterProps) {
  return (
    <Select items={INDUSTRIES} onValueChange={onChange}>
      <SelectTrigger className="w-full bg-white">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Industries</SelectLabel>
          {INDUSTRIES.map((industry) => (
            <SelectItem key={industry.value} value={industry.value}>
              {industry.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default IndustryFilter;
