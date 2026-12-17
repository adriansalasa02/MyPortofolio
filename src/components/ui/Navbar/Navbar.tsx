import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const baseURL="Portofolio";
function Navbar(){
    return(        
         <nav className={styles.navbar}>
            <div className={styles.navbarLeft}>
                <ul className={styles.navbarmenu}>     
                    <li> <Link to="/"></Link>Adrian</li>                    
                </ul>
            </div>

            <div className={styles.navbarRight}>
                <ul className={styles.navbarmenu}>     
                    <li> <Link to="/home">Home</Link></li>
                    <li> <Link to="/skills">Skills</Link></li>
                    <li> <Link to="/orders">Order</Link> </li>
                    <li> <Link to="/project">Project</Link></li>
                    <li> <Link to="/contact">Contact</Link></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar