import React from 'react';
import {Carousel,Card} from 'react-bootstrap';
import {useContext} from 'react';
import {WeatherContext} from '../context/WeatherContext.js';
import CityList from '../components/CityList.js';
const WeatherCarrousel = () => {
    const {weather,selectedCity} = useContext(WeatherContext);
    const city = Array.isArray(weather) ? weather.find((c) => c.nombre === selectedCity) : weather[0];
    if (!city) return null;
    return(
      <>
      <Carousel>
      {city.fechas.map((entry,idx)=>
        <Carousel.Item key={idx}>
          <Card className='text-center'>
            <Card.Img variant='top' style= {{maxHeight:"200px", objectFit:"cover"}} src={city.imagen} alt={city.nombre}></Card.Img>
              <Card.Body>
              <Card.Title>{city.nombre} - {entry.fecha}</Card.Title>
              <Card.Text>
                  <strong>Temperatura: {entry.temperatura.maxima} / {entry.temperatura.minima}</strong>
              </Card.Text>
              </Card.Body>
          </Card>
        </Carousel.Item>
      )}
      </Carousel>
      <h3 className='mt-4 text-center' style={{color:'blue', position:'relataive'}}><strong>Seleccionar Ciudad</strong></h3>
              <CityList />

      </>



    );



}
export default WeatherCarrousel;