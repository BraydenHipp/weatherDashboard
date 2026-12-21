export function LocationBar( { geoLoc, currentWeather } ) {
  return (
    <div className="location-bar-container">
      <p className="location-bar"> 
        { geoLoc[0].name }, { geoLoc[0].state }
      </p> 
      <p className="main-temp">
        {Math.round(currentWeather.data[0].temp)} &deg;F
      </p>
    </div>
  );
}