import { IconSearch } from "@tabler/icons-react";

import styles from "./Header.module.css";
import { DropdownMenuAvatar } from "@/src/shared/DropdownMenuAvatar.tsx";
import { DropdownLanguageSelect } from "@/src/shared/DropdownLanguageSelect";

function Header() {
  return (
    <div className={styles.header}>
      <IconSearch stroke={2} />
    
    <div className={styles.actions}>
      <DropdownLanguageSelect />
      <DropdownMenuAvatar />

    </div>
    </div>
  );
}

export default Header;
