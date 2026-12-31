import Navbar from "../../ui/Navbar"
import styles from './Skills.module.css'
import type { ISkill } from "../../../types/skill"
import { useEffect, useState } from "react"
import { getSkills } from "./Skills.constant"
import Button from "../../ui/Button"

const Skills=()=>{
    const[skills, setSkills] =useState([]);
    const[buttonColor, setButtonColor]=useState<boolean>(false)
    const[selectedCategory, setSelectedCategory]=useState('All')
    const filteredSkill= selectedCategory === 'All' ? getSkills: getSkills.filter(getSkills => getSkills.category===selectedCategory);    
    console.log('selected:',selectedCategory);
    
    // useEffect(()=>{
    //     const FetchSkills=async()=>{
    //         const result=await {getSkills};
    //         console.log(result{id})
    //         // setSkills(result.name)
    //     }
    //     FetchSkills()
    // })
    return(        
        <main> 
            <section className={styles.textInput2}>
                {/* <h1 className={styles.titleSkill}>My Expertise</h1>                
                <p className={styles.titleFeatured}>SKILL & TECHNOLOGY</p> */}
                <h1 className={styles.sectionTitle}>MY EXPERTISE</h1>                
                <p className={styles.sectionSkillHeading}>Skill & <span style={{color:' rgba(21, 101, 250, 0.897)'}}>Technologies</span></p>
                <div className={styles.lineColor}> </div>
            <div className={styles.divBtnSkill1}>

                <Button onClick={()=>setSelectedCategory('All')}                                 
                    className={selectedCategory ==='All' ? styles.btnColor: styles.btnSkill1}
                >
                ALL</Button> 

                <Button onClick={()=>setSelectedCategory('Frontend')}                                 
                    className={selectedCategory ==='Frontend' ? styles.btnColor: styles.btnSkill1}
                >
                Frontend</Button> 
                
                <Button onClick={()=>setSelectedCategory('Backend')}                     
                    className={selectedCategory==='Backend' ? styles.btnColor: styles.btnSkill1}
                    >Backend
                </Button>

                <Button onClick={()=>setSelectedCategory('Tools')}                     
                    className={selectedCategory==='Tools' ? styles.btnColor: styles.btnSkill1}
                    >Tools
                </Button>
            </div>
            
            <div className={styles.gridColorDiv}>
                {filteredSkill.map((item)=>(
                    <div className={styles.gridColorDivShadow}>
                      <h2 className={styles.fontColor}>                      
                        {item.name}                    
                    </h2>
                    <div className={styles.gridColorDiv2}>
                        <div className={styles.fontColor2} style={{width:`${item.level}%`}}></div>
                    </div>
                    </div>
                ))}
            </div>
            </section>
            
            <Navbar />
        </main>        
    )
}

export default Skills