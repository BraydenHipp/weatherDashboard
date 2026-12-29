export function TempContainer( {currentWeather, dailyWeather} ) {

  const imageURL = `https://openweathermap.org/img/wn/${currentWeather.data[0].weather[0].icon}@4x.png`

  console.log(imageURL);
  return (
    <div className="temp-container">
      <p className="temp-header">
        Current Weather
      </p>
      <p>
        {currentWeather.data[0].temp}
      </p>
      <p className="current-temp"> 
        High: {dailyWeather.data[0].temp.min} &emsp; Low: {dailyWeather.data[0].temp.max}
      </p>
      <p className="weather-description">
        {dailyWeather.data[0].weather[0].description}
      </p>

      <img src={imageURL} className="icon"></img>
    </div>
  )
}