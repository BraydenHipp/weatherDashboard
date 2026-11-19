export function WindContainer( {currentWeather} ) {
  return (
    <div className="wind-container">
      <p>
        wind speed : {currentWeather.data[0].wind_speed}
      </p>
      <p>
        wind gusts : {currentWeather.data[0].wind_gust}
      </p>
      <p>
        wind degreee : {currentWeather.data[0].wind_deg}
      </p>
    </div>
  );
}