import React from 'react';
import { useParams } from 'react-router-dom';
import {useContext} from 'react';
import { WeatherContext } from '../context/WeatherContext';
import {Table} from 'react-bootstrap';

const CityDetails = () => {
    const {nombre} = useParams();
    const {weather,selectedCity} = useContext(WeatherContext);
    const city = weather.find((c) => c.nombre === nombre);
    if (!city) return <p><strong>Ciudad No Encontrada</strong></p>
return(
 <>
  <h2>{city.nombre}<img src={city.imagen} alt ={city.nombre}></img></h2>
 
 
 
 </>


);


}
export default CityDetails;