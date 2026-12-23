import { Button, buttonVariants } from "@/components/ui/button";
import styles from "./CompanyCard.module.css";

import { Company } from "../model//company.types";

function CompanyCard({ company }: { company: Company }) {
  return (
    <div className={styles.card}>
      <p className="text-4xl uppercase font-700">{company.name}</p>

      <p>Location: {company.countries.join(" ")}</p>

      <p>Description: {company.description}</p>

      <a
        href={company.careersUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ variant: "default" })}
      >
        View careers
      </a>
    </div>
  );
}

export default CompanyCard;
