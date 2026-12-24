import { buttonVariants } from "@/components/ui/button";
import styles from "./CompanyCard.module.css";

import { IconProtocol } from "@tabler/icons-react";

import { Company } from "../model//company.types";

function CompanyCard({ company }: { company: Company }) {
  return (
    <div className={styles.card}>
      <div className="grid gap-8">
        <p className="text-6xl uppercase font-700">{company.name}</p>

        <p className="text-xl">Location: {company.countries.join(" ")}</p>

        <p>Description: {company.description}</p>
      </div>

      <div className={styles.careersPage}>
        <IconProtocol size={48} className={styles.careersIcon} stroke={2} />

        <a className="text-2xl" href={company.careersUrl} target="_blank">
          View careers
        </a>
      </div>
    </div>
  );
}

export default CompanyCard;
