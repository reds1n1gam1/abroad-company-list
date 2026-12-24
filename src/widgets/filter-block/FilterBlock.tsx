import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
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
      <div className="grid w-full gap-6 grid-cols-4">
        <Search value={searchQuery} onChange={setSearchQuery} />

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button>Location</Button>} />
          <DropdownMenuContent>
            <DropdownMenuItem>
              <IconUser />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconCreditCard />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconSettings />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <IconLogout />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button>Industry</Button>} />
          <DropdownMenuContent>
            <DropdownMenuItem>
              <IconUser />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconCreditCard />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconSettings />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <IconLogout />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button>Search</Button>
      </div>
    </div>
  );
}

export default FilterBlock;
