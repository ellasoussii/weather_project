import React from "react";
import {Link} from 'react-router-dom';
import '../styles/NavBar.css';

export default function NavBar (){
    return(
        <nav className="navbar" >
            <ul className="nav-links">
                <li>
                    <Link to="/" className="nav-links">Accueil</Link>
                </li>

               <li>
                    <Link to="/weather">Météo</Link>
                </li>


                <li>
                    <Link to="/about">A propos</Link>
                </li>

                <li>
                    <Link to="/SignUp">S'authentifier</Link>
                </li>



            </ul>


        </nav>
    );
}