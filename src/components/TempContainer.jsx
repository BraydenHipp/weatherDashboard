export function TempContainer( {currentWeather, dailyWeather} ) {
  // TODO need to add icons 
  return (
    <div className="temp-container">
      <p>
        {currentWeather.data[0].temp}
      </p>
      <p>
        min = {dailyWeather.data[0].temp.min}
      </p>
      <p>
        max = {dailyWeather.data[0].temp.max}
      </p>
      <p>
        {dailyWeather.data[0].weather[0].description}
      </p>
    </div>
  )
}