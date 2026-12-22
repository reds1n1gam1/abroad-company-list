import { IconSearch } from "@tabler/icons-react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <div className={styles.footer}>
      <IconSearch stroke={2} />
    </div>
  );
}

export default Footer;
