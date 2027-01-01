import { Link, useNavigate } from 'react-router-dom';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import Navbar from "../../ui/Navbar";
import styles from './Contact.module.css';
import { myContact } from './Contact.constant';
import { useState, type SubmitEvent } from 'react';
import { postComment } from '../../../services/order.service';
import btnStyles from '../../ui/Button/Button.module.css';

const Contact=()=>{

const handleMessage=async(event:SubmitEvent)=>{
        event.preventDefault();
        const form=event.target as HTMLFormElement;
        // form.append("access_key", "7287a6cd-fe9d-490d-8556-3984169e7119");
                
        const payload={
            vSubject:form.vSubject.value,
            vMail:form.vMail.value,
            vMessage:form.vMessage.value,
            access_key:'7287a6cd-fe9d-490d-8556-3984169e7119'                     
        }        
        await postComment(payload);
        
        form.vSubject.value='';
        form.vMail.value='';
        form.vMessage.value ='';
    }


    return(
        <main>
              <section className={styles.textInput2}>
                <h1 className={styles.titleSkill}>Get in touch</h1>  
                <div className={styles.lineColor}> </div>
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
                <form className={styles.form} onSubmit={handleMessage}>
                <div>                         
                    <div className={styles.input}>
                        <Input id="vSubject" label='Subject' name="vSubject" placeholder="Insert subject" required />                        
                    </div>
                    <div className={styles.input}>
                        <Input id="vMail" label='Email' name="vMail" placeholder="Insert your email" required />                        
                    </div>
                    <div className={styles.input}>
                        <label style={{fontWeight:'700'}}>Message</label>
                        {/* <Input id="message" label='Message' name="message" placeholder="Insert your message" required />                         */}
                        <textarea id="vMessage" className={styles.txtArea} name="vMessage" placeholder=" Insert your message" required></textarea>
                    </div>
                     
                </div>
                <Button type="submit" className={btnStyles.buttonAlternate}>Submit</Button>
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