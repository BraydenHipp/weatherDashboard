// Each component has a low and high for each day of the week
// What is passed in is a singular day
export function SevenDayForecastComponent( { dailyForcast } ) {

  const date = new Date(dailyForcast.dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

  const imageURL = `https://openweathermap.org/img/wn/${dailyForcast.weather[0].icon}@4x.png`
  
  return (
    <div className="seven-day-forecast">
      <p>
        {dayName}      
      </p>
      <p>
        Min: { Math.round(dailyForcast.temp.min) }
      </p>
      <p>
        Max: { Math.round(dailyForcast.temp.max) }
      </p>
      <img src={imageURL} className="forecast-image"></img>
    </div>
  )

}