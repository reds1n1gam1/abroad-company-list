import { CompanyCard } from "@/src/entities/company/ui";

import styles from "./CompanyList.module.css";
import { Company } from "@/src/entities/company/model/company.types";
import { CompanyListEmpty } from "./CompanyListEmpty";

interface CompanyListProps {
  companies: Company[];
}

function CompanyList({ companies }: CompanyListProps) {
  const companiesList = companies.map((company) => (
    <CompanyCard key={company.id} company={company} />
  ));

  if (!companies.length) {
    return <CompanyListEmpty />;
  }

  return (
    <div className="container mx-auto p-4 grid gap-6">
      <div className={styles.cardList}>{companiesList}</div>
    </div>
  );
}

export default CompanyList;
