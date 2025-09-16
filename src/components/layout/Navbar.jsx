import {Link} from 'react-router-dom'
import Container from './Container'
import styles from './Navbar.module.css'
import logo from '../../img/costs_logo.png'

function Navbar(){
    return(
    <nav className={styles.navbar}>
        <Container>
           <ul className={styles.list}> 
            <li className={styles.item}><Link to ='/'><img src={logo} alt="Costs" /> </Link></li>
            <li className={styles.item}><Link to ='/Company'>Empresa</Link></li>
            <li className={styles.item}><Link to ='/NewProject'>Novo Projeto</Link></li>
            <li className={styles.item}><Link to ='/Projects'>Projetos</Link></li>
            <li className={styles.item}><Link to ='/Contact'>Contatos</Link></li>
            </ul>
        </Container>
    </nav>
    
    )
}

export default Navbar