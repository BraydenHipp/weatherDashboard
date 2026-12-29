export function UVIndexContainer ( {currentWeather} ) {

  return (
    <div className="UV-index-container">
      <p className="uv">
        UV : {currentWeather.data[0].uvi}
      </p>

    </div>
  );

}