import React, { useContext } from 'react';
import {Link} from 'react-router-dom';
import { WeatherContext } from '../context/WeatherContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

//navbar con submenu de ciudades

const NavBar = () => {
    const {weather,setSelectedCity} = useContext(WeatherContext);
    console.log("Tiempo desde Navbar:",weather);
    
    return(
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
        <Link className='navbar-brand mt-2 p-1' to ='/'> <strong>Tiempo</strong></Link>
           {/* 🔹 Botón toggler para móvil */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className='collapse navbar-collapse' id="navbarNavDropdown">
          <ul className='navbar-nav ms-auto me-3'>
            <li className='nav-item dropdown'>
              <span className='nav-link dropdown-toggle' role="button" data-bs-toggle='dropdown'>Ciudades</span>
              <ul className='dropdown-menu dropdown-menu-end show'>
              {Array.isArray(weather) && weather.map((city)=>
              
                <li key={city.nombre}>
                    <Link className='dropdown-item' to ={`/ciudad/${city.nombre}`}>
                    {city.nombre}
                    </Link>
                </li>
              )}
              </ul>
            </li>
          </ul>
        </div>
      </nav>




    );



};
export default NavBar;
