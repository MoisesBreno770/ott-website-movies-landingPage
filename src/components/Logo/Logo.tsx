import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';

export const Logo = () => {
    return (
        <article className='z-[50]'>
            <Link to="/">
                <img src={logo} alt="Logo Stream Vibe" width={200} height={60} />
            </Link>
        </article>
    )
}