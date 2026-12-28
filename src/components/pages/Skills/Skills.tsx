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
                <h1 className={styles.titleSkill}>My Expertise</h1>                
                <p className={styles.titleFeatured}>SKILL & TECHNOLOGY</p>
            <div className={styles.divBtnSkill1}>
                {/* <Button onClick={()=>setSelectedCategory('Frontend')} className={`${selectedCategory === 'Frontend' ?                    
                'background-color: rgb(37,99,235) color: rgb(255,255,255)' : 
                'background-color: rgb(38,38,38) color: rgb(59 130 246) Hover: rgb(30,58,138)'}`}>Frontend</Button>                         */}
                {/* <Button onClick={()=>setSelectedCategory('Frontend')} className={styles.btnSkill1}>Frontend</Button>                         */}
                <Button onMouseEnter={()=>setButtonColor(buttonColor===true)}                
                onMouseLeave={()=>setButtonColor(buttonColor===false)} 
                onClick={()=>setSelectedCategory('Frontend')}                 
                className={styles.btnSkill1}
                >
                Frontend</Button> 
                
                <Button onClick={()=>setSelectedCategory('Backend')} className={styles.btnSkill1}>Backend</Button>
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