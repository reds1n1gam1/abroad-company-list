"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DropdownLanguageSelect() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">English</Button>} />
      <DropdownMenuContent>
        <DropdownMenuItem>
          {/* <UserIcon /> */}
          English
        </DropdownMenuItem>

        <DropdownMenuItem>
          {/* <CreditCardIcon /> */}
          Kazakh
        </DropdownMenuItem>
        <DropdownMenuItem>
          {/* <CreditCardIcon /> */}
          Russian
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
