import { Link } from 'react-router-dom';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import Navbar from "../../ui/Navbar";
import styles from './Contact.module.css';
import { myContact } from './Contact.constant';

const Contact=()=>{
    return(
        <main>
              <section className={styles.textInput2}>
                <h1 className={styles.titleSkill}>Contact</h1>  
                <p className={styles.paragraph}>If you are interested in my work, <br />
                    please get in touch via the email address provided, <br />
                    or you can reach me at the number below. <br />
                </p>
                </section>

                <section>
                <div className={styles.paragraph}>
                    {myContact.map((item)=>(
                        <p>
                         <img src={item.WA} className={styles.imgContact}/> <span className={styles.spanItem}>{item.pnumber}</span>
                         <img src={item.email} className={styles.imgContact}/> <span className={styles.spanItem}>{item.pmail}</span>
                         <img src={item.linkedin} className={styles.imgContact}/> <span className={styles.spanItem}>{item.pmail}</span>
                        </p>
                    ))}
                </div>
                <form className={styles.form}>
                <div>                         
                    <div className={styles.input}>
                        <Input id="subject" label='subject' name="subject" placeholder="Insert subject" required />                        
                    </div>
                    <div className={styles.input}>
                        <Input id="vMail" label='Mail' name="vMail" placeholder="Insert Email" required />                        
                    </div>
                    <div className={styles.input}>
                        <Input id="message" label='message' name="message" placeholder="Insert Message" required />                        
                    </div>
                     
                </div>
                <Button type="submit" >Submit</Button>
            </form>
                </section>
            <Navbar />
            {/* <section>
            <form className={styles.form}>
                <div>                    
                    <div className={styles.input}>
                        <Input id="vMail" label='Mail' name="vMail" placeholder="Insert Email" required />                        
                    </div>
                    <div className={styles.input}>
                        <Input id="subject" label='subject' name="subject" placeholder="Insert subject" required />                        
                    </div>
                    <div className={styles.input}>
                        <Input id="message" label='message' name="message" placeholder="Insert Message" required />                        
                    </div>
                     
                </div>
                <Button type="submit" >Submit</Button>
            </form>
            </section> */}
        </main>
    )
}

export default Contact