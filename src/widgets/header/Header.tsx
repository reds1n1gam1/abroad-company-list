import { IconSearch } from "@tabler/icons-react";

import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.header}>
      <IconSearch stroke={2} />
    </div>
  );
}

export default Header;
