import { fetchCurrentWeather } from './services/currentWeatherService';
import { fetchGeolocation } from './services/geolocationService';
import { useState } from 'react';
import { LocationBar } from './components/LocationBar';
import { SearchBar } from './components/SearchBar';
import { TempContainer } from './components/TempContainer';
import { fetchDailyForecast } from './services/dailyForcast';
import { FeelsLikeContainer } from './components/FeelsLikeContainer';
import { SunriseSunsetContainer } from './components/SunriseSunsetContainer';
import './App.css'

function App() {

  const [loading, setLoading] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [geoLoc, setGeoLoc] = useState(null);
  const [dailyWeather, setDailyWeather] = useState(null);
  
  const queryData = async ( {cityName, stateCode} ) => {

    setLoading(true); // Make sure to start loading before any requests start
    
    try {

      const geoLoc = await fetchGeolocation(cityName, stateCode);
      setGeoLoc(geoLoc);
      console.log(geoLoc);

      if (!geoLoc || geoLoc.length === 0) {
        console.error('Failed to get location data');
      }
      
      const lat = geoLoc[0].lat;
      const lon = geoLoc[0].lon;
  
      const currentWeather = await fetchCurrentWeather(lat, lon);
  
      setCurrentWeather(currentWeather);
      console.log(currentWeather);

      const dailyForecast = await fetchDailyForecast(lat, lon);
      console.log(dailyForecast)
      setDailyWeather(dailyForecast);

      
      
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
        <LocationBar geoLoc={geoLoc}/>
        <TempContainer currentWeather={currentWeather} dailyWeather={dailyWeather}/>
        <FeelsLikeContainer currentWeather={currentWeather} dailyWeather={dailyWeather}/>
        <SunriseSunsetContainer currentWeather={currentWeather}/>
      </>

    )
  }

  return (
      <SearchBar onSearch={queryData}/>
      
  )

}

export default App
