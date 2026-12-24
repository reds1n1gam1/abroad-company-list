import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import { IconSearch } from "@tabler/icons-react";

interface CompanySearchProps {
  value: string;
  onChange: (value: string) => void;
}

function Search({ value, onChange }: CompanySearchProps) {
  return (
    <InputGroup className="bg-white">
      <InputGroupInput
        placeholder="Search..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <InputGroupAddon>
        <IconSearch />
      </InputGroupAddon>
    </InputGroup>
  );
}

export default Search;
