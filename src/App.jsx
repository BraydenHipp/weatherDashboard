import { fetchCurrentWeather } from './services/currentWeatherService';
import { fetchGeolocation } from './services/geolocationService';
import { useState } from 'react';
import { LocationBar } from './components/LocationBar';
import { SearchBar } from './components/SearchBar';
import './App.css'

function App() {

  const [loading, setLoading] = useState(null);
  const [dailyWeather, setDailyWeather] = useState(null);
  const [geoLoc, setGeoLoc] = useState(null);

  
  const queryData = async ( {cityName, stateCode} ) => {

    setLoading(true); // Make sure to start loading before any requests start
    
    try {

      const geoLoc = await fetchGeolocation(cityName, stateCode);
      console.log(geoLoc);
      setGeoLoc(geoLoc);

      if (!geoLoc || geoLoc.length === 0) {
        console.error('Failed to get location data');
      }
      
      const lat = geoLoc[0].lat;
      const lon = geoLoc[0].lon;
  
      const dailyWeather = await fetchCurrentWeather(lat, lon);
  
      setDailyWeather(dailyWeather);
  
      console.log(dailyWeather);
      
    } catch (error) {
      console.error('Error fetching API data from queryData', error);
    } finally {
      setLoading(false);
    }


  }

  if (loading === false) {
    return (
      <>
      <SearchBar onSearch={queryData}/>
      <LocationBar geoLoc={geoLoc} />
      </>

    )
  }

  return (
      <SearchBar onSearch={queryData}/>
      
  )

}

export default App
