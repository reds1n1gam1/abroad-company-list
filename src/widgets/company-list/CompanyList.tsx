import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationLink,
  PaginationEllipsis,
  PaginationNext,
} from "@/components/ui/pagination";
import { CompanyCard } from "@/src/entities/company/ui";

import styles from "./CompanyList.module.css";
import { Company } from "@/src/entities/company/model/company.types";

interface CompanyListProps {
  companies: Company[];
}

function CompanyList({ companies }: CompanyListProps) {
  const companiesList = companies.map((company) => (
    <CompanyCard key={company.id} company={company} />
  ));

  return (
    <div className="container mx-auto p-4 grid gap-6">
      <div className={styles.cardList}>{companiesList}</div>

      <div>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

export default CompanyList;
