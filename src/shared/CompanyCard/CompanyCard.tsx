import { Button } from "@/components/ui/button";
import styles from "./CompanyCard.module.css"

function CompanyCard() {
    return ( <div className={styles.card}>
        <p className="text-4xl uppercase font-700">Company name</p>

        <p>Location: USA</p>

        <p>Field of work: IT</p>

        <Button>Open careers page</Button>

    </div> );
}

export default CompanyCard;