import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Routes, Route}  from 'react-router-dom';
import {WeatherProvider} from './context/WeatherContext.js';
import Navbar from './components/NavBar.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Container from 'react-bootstrap/Container';
import WeatherCarrousel from './components/WeatherCarrousel.js';
import CityDetails from './components/CityDetails.js';

function App() {
  return (
    <>
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Ejemplo Context y Provider
        </p>
      </header>

    </div>
     {/*El WeatherProvider envuelve a toda la aplicación para que cualquier componente pueda acceder al contexto del clima y sus funciones. El Router envuelve a los componentes que necesitan acceso a las rutas, como el Navbar y las páginas de WeatherCarrousel y CityDetails. */}

    <WeatherProvider>
      <Router>
        <Navbar />
        <Container className='mt-4'>
          <Routes>
            <Route path='/' element={<WeatherCarrousel />}></Route>
            <Route path='/ciudad/:nombre' element={<CityDetails />}></Route>
          </Routes>
        </Container>
      </Router>
    </WeatherProvider>
    
    </>
  );
}

export default App;
