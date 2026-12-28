import { Link } from 'react-router-dom';
import Button from '../../ui/Button';
import styles from './Home.module.css'
import Navbar from '../../ui/Navbar';

const Home = ()=> {

    return(
        <main className={styles.home}>
            <section className={styles.textInput}>
            <div className={styles.opening}>
                <h1 className={styles.txtTitle}>Hello, I'm <span style={{color:'#5e3bee'}}>Adrian</span></h1>
                <h2 className={styles.txtSubTitle}>FullStack Developer</h2>                        
            </div>
            </section>
            <section className={styles.textP}>
                 <p >I'am a Web Programmer based in Jakarta, Indonesia. <br />
                    I strive to build immersive and beautiful web application through carefully <br />
                    crafted code and user-centric design   
                </p>  
            <div className={styles.bMargin}>
                <Button className={styles.vWorks}>View Works</Button>
                <Button className={styles.colButton}>Hire me</Button>
            </div> 
            </section>
                <Navbar />            
        </main>
    )
}

export default Home;