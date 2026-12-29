export function WindContainer( {currentWeather} ) {
  return (
    <div className="wind-container">
      <p className="wind-header">
        Wind
      </p>
      <p>
        wind speed : {currentWeather.data[0].wind_speed} MPH
      </p>
      <p className="wind-gusts">
        wind gusts : {currentWeather.data[0].wind_gust}
      </p>
      <p className="wind-degree">
        wind degree : {currentWeather.data[0].wind_deg}
      </p>
    </div>
  );
}