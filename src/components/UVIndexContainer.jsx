export function UVIndexContainer ( {currentWeather} ) {

  return (
    <div className="uv-index-container">
      <p>
        UV index : {currentWeather.data[0].uvi}
      </p>

    </div>
  );

}