import styles from "./HomePage.module.css"

export default function HomePage() {
    return ( 
        <div className={styles.homeContainer}>
        
            <p className="text-6xl font-700 uppercase">Find your next company</p>
            <p className="text-2xl font-700">Explore companies around the world, discover their tech stacks and visit their career pages to find your next opportunity.</p>

        </div>
    )
}