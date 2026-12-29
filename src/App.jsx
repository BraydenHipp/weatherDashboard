// TODO add automatic state refresh
import { UVIndexContainer } from './components/UVIndexContainer';
import { fetchCurrentWeather } from './services/currentWeatherService';
import { fetchGeolocation } from './services/geolocationService';
import { useState } from 'react';
import { LocationBar } from './components/LocationBar';
import { SearchBar } from './components/SearchBar';
import { TempContainer } from './components/TempContainer';
import { fetchDailyForecast } from './services/dailyForcast';
import { FeelsLikeContainer } from './components/FeelsLikeContainer';
import { SunriseSunsetContainer } from './components/SunriseSunsetContainer';
import { WindContainer } from './components/WindContainer';
import { fetchWeeklyForecast } from './services/WeeklyForecast';
import { SevenDayForecastComponent } from './components/SevenDayForecastComponent';
import { DateContainer } from './components/DateContainer';
import './App.css'

function App() {

  const [loading, setLoading] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [geoLoc, setGeoLoc] = useState(null);
  const [dailyWeather, setDailyWeather] = useState(null);
  const [SevenDayForecast, SetSevenDayForecast] = useState(null);
  
  
  
  const queryData = async ( {cityName, stateCode} ) => {

    setLoading(true); // Make sure to start loading before any requests start
    
    try {

      const geoLoc = await fetchGeolocation(cityName, stateCode);
      setGeoLoc(geoLoc);
      

      if (!geoLoc || geoLoc.length === 0) {
        console.error('Failed to get location data');
      }
      
      const lat = geoLoc[0].lat;
      const lon = geoLoc[0].lon;
  
      const currentWeather = await fetchCurrentWeather(lat, lon);
      setCurrentWeather(currentWeather);
      
      const dailyForecast = await fetchDailyForecast(lat, lon);
      setDailyWeather(dailyForecast);

      const weeklyForecast = await fetchWeeklyForecast(lat, lon);
      SetSevenDayForecast(weeklyForecast);
      console.log(SevenDayForecast);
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
        <LocationBar geoLoc={geoLoc} currentWeather={currentWeather}/>
        <DateContainer currentWeather={currentWeather}/>
        <div className="weather-data-container">
          <SunriseSunsetContainer currentWeather={currentWeather} />
          <TempContainer currentWeather={currentWeather} dailyWeather={dailyWeather} />
          <FeelsLikeContainer currentWeather={currentWeather} dailyWeather={dailyWeather} />
          <UVIndexContainer currentWeather={currentWeather} />        
          <WindContainer currentWeather={currentWeather}/>
        </div>
        <div className="seven-day-forecast-container">
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[0]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[1]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[2]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[3]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[4]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[5]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[6]} />
          <SevenDayForecastComponent dailyForcast={SevenDayForecast.data[7]} />
        </div>
      </>

    )
  }

  return (
      <SearchBar onSearch={queryData}/>
  )

}

export default App
