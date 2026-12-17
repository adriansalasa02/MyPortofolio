import { Link } from 'react-router-dom';
import Button from '../../ui/Button';
import styles from './Home.module.css'
import Navbar from '../../ui/Navbar';

const Home = ()=> {
const auth=localStorage.getItem('auth');
    return(
        <main className={styles.home}>
            <section className={styles.textInput}>
            <div >
                <h1 >Hello, I'm</h1>
                <h1 >Adrian Salasa</h1>                        
            </div>
            </section>
            <section className={styles.textP}>
                 <p >I'am a Web Programmer based in Jakarta, Indonesia. <br />
                    I strive to build immersive and beautiful web application through carefully <br />
                    crafted code and user-centric design   
                </p>  
            <div className={styles.bMargin}>
                <Button color='primary'>Hire me</Button>
            </div> 
            </section>
                <Navbar />
             {/* {auth ? 
                <Link to="/orders">
                    <Button>Lets Order..!</Button>
                </Link>
                : 
                <Link to="/login">
                    <Button>Login</Button>
                </Link>
            } */}
        </main>
    )
}

export default Home;