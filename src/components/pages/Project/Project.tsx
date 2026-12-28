import Navbar from "../../ui/Navbar"
import styles from './Project.module.css'
import {projects} from './Projects.constants'
import type { IProject } from "../../../types/project" 

const Project=()=>{
    return(        
        <main>             
            {/* <section className={styles.textInput2}> */}
                {/* <p className={styles.titleSkill}>MY PORTOFOLIO</p> */}
                {/* <h2 className={styles.titleFeatured}>FEATURED PROJECT</h2>                 */}
            <section className={styles.portofolioContainer}>
                <p className={styles.sectionTitle}>MY PORTOFOLIO</p>
                <h2 className={styles.sectionSkillHeading}>FEATURED PROJECT</h2>                
                    <div className={styles.list}>
                            {projects.map((item:IProject)=>(
                                <div className={styles.item} key={item.id}>
                                    <img src={item.image_url} alt={item.name} className={styles.image} />
                                    <h2>{item.name}</h2>                            
                                    <p>{item.description}</p>                                      
                                    <p className={styles.vLink}>Go to URL<img src={item.logo} className={styles.spanImg}/></p>
                                </div>
                            ))}
                    </div>
            </section>            
            
            <Navbar />
        </main>        
    )
}

export default Project