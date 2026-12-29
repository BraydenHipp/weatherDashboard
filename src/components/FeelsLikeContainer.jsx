export function FeelsLikeContainer( {currentWeather, dailyWeather} ) {

  return (
    <div className="feels-like-container">
      <p className="feels-like-header">
        Feels Like
      </p>
      <p>
         {currentWeather.data[0].feels_like}
      </p>

      <p className="morning-feels-like">
        morning {dailyWeather.data[0].feels_like.morn}
      </p>

      <p className="evening-feels-like">
        evening {dailyWeather.data[0].feels_like.eve}
      </p>

      <p className="night-feels-like">
        night {dailyWeather.data[0].feels_like.night}
      </p>

    </div>
  )

}