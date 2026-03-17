import webLogo from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className='nav-container'>
            <div className='nav-left'>
                <img src={webLogo} alt="" />
                <h3>MealDB</h3>
            </div>
            <div className='nav-right'>
                <p>Home</p>
                <p>Menu</p>
                <p>Order</p>
                <p>Contact</p>
            </div>
        </nav>
    );
}

export default Navbar;