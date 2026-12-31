import Navbar from "../../ui/Navbar"
import styles from './Project.module.css'
import {projects} from './Projects.constants'
import type { IProject } from "../../../types/project" 
import { Link, useNavigate } from "react-router-dom";

const Project=()=>{
    return(        
        <main>             
            {/* <section className={styles.textInput2}> */}
                {/* <p className={styles.titleSkill}>MY PORTOFOLIO</p> */}
                {/* <h2 className={styles.titleFeatured}>FEATURED PROJECT</h2>                 */}
            <section className={styles.portofolioContainer}>
                <p className={styles.sectionTitle}>MY PORTOFOLIO</p>
                <h2 className={styles.sectionSkillHeading}>FEATURED <span style={{color:' rgba(21, 101, 250, 0.897)'}}>PROJECT</span> </h2>  
                    <div className={styles.lineColor}> </div>              
                    <div className={styles.list}>
                            {projects.map((item:IProject)=>(
                                <div className={styles.item} key={item.id}>
                                    <img src={item.image_url} alt={item.name} className={styles.image} />
                                    <h2>{item.name}</h2>                            
                                    <p>{item.description}</p>                                      
                                    <p className={styles.vLink}>Go to URL
                                        {/* {item.proj_url ? <a href={item.proj_url}></a> : `${alert('no active url')}` } */}
                                        <a href={item.proj_url ? item.proj_url:'' }> 
                                            <img src={item.logo} className={styles.spanImg}/>
                                        </a>
                                    </p>
                                </div>
                            ))}
                    </div>
            </section>            
            
            <Navbar />
        </main>        
    )
}

export default Project