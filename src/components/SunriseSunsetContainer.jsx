export function SunriseSunsetContainer ( {currentWeather} ) {
  // Convert unix time to an actual time
  const sunrise = new Date(currentWeather.data[0].sunrise * 1000).toTimeString();
  const sunset = new Date(currentWeather.data[0].sunset * 1000).toTimeString();

  // Formate the data
  const sunriseHours = parseInt(sunrise.substring(0, 2));
  const sunriseMinutes = sunrise.substring(3, 5);
  const formatedSunrise = sunriseHours.toString() + ":" + sunriseMinutes.toString();

  const sunsetHours = parseInt(sunset.substring(0, 2)) - 12; 
  const sunsetMinutes = parseInt(sunset.substring(3, 5));
  const formattedSunset = sunsetHours.toString() + ":" + sunsetMinutes.toString()
  

  return (
    <div className="sunrise-sunset-container">
      <p className="sunrise">
        Sunrise  {formatedSunrise} AM
      </p>
      <p className="sunset">
        Sunset  {formattedSunset} PM
      </p>
    </div>
  )

}