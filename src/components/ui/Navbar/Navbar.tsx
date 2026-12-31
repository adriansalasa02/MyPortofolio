import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const baseURL="portofolio";
const Navbar=()=>{
    return(        
         <nav className={styles.navbar}>
            <div className={styles.navbarLeft}>
                <ul className={styles.navbarmenu}>     
                    <li> <Link to="/portofolio"></Link>Adrian</li>                    
                </ul>
            </div>

            <div className={styles.navbarRight}>
                <ul className={styles.navbarmenu}>     
                    <li className={styles.navCol}> <Link to={'/'+baseURL+'/'} className={styles.navLink}>Home</Link></li>
                    <li className={styles.navCol}> <Link to={'/'+baseURL+'/skills'} className={styles.navLink}>Skills</Link></li>
                    {/* <li className={styles.navCol}> <Link to="/orders" className={styles.navLink}>Order</Link> </li> */}
                    <li className={styles.navCol}> <Link to={'/'+baseURL+'/project'} className={styles.navLink}>Works</Link></li>
                    <li className={styles.navCol}> <Link to={'/'+baseURL+'/contact'} className={styles.navLink}>Contact</Link></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar