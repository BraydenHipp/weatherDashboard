import { fetchCurrentWeather } from './services/currentWeatherService';
import { fetchGeolocation } from './services/geolocationService';
import { useEffect, useState } from 'react';
import {  } from './components/SearchInput';
import './App.css'

function App() {
  const [geolocation, setGeolocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // UseEffect cannot by async so you have to declare an async function inside the effect 
  // It's also convented to store that result in a variable then call it immediately 

  



  return (
    <SearchBar />
  )

}

export default App
