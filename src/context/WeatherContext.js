import react from'react-bootstrap';
import { children, createContext, useEffect, useState } from 'react';
import weatherdata from '../data/weather.json';

//creacion del contexto
export const WeatherContext = createContext();
//creacion del provider
export const WeatherProvider = ({children}) => {
  const [weather, setWeather]=useState([]);
  const [selectedCity, setSelectedCity] = useState(null);

  //useEffect
  useEffect (()=> {
    setWeather(weatherdata.ciudades);
    setSelectedCity(weatherdata.ciudades[0]?.nombre || null);
  },[]);

  //renderizado
  return (
    <WeatherContext.Provider value ={{weather,selectedCity,setSelectedCity}}>
      {children}
    </WeatherContext.Provider>



  );

}