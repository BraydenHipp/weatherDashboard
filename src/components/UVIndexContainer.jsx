export function UVIndexContainer ( {currentWeather} ) {

  return (
    <div className="UV-index-container">
      <p>
        UV index : {currentWeather.data[0].uvi}
      </p>

    </div>
  );

}