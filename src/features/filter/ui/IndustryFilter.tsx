import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@base-ui/react";
import {
  IconUser,
  IconCreditCard,
  IconSettings,
  IconLogout,
} from "@tabler/icons-react";

function IndustryFilter() {
  return (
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
  );
}

export default IndustryFilter;
