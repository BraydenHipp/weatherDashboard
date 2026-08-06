export function FeelsLikeContainer( {currentWeather, dailyWeather} ) {

  return (
    <div className="feels-like-container">
      <p>
        feels like : {currentWeather.data[0].feels_like}
      </p>

      <p>
        feels like : morning {dailyWeather.data[0].feels_like.morn}
      </p>

      <p>
        feels like : evening {dailyWeather.data[0].feels_like.eve}
      </p>

      <p>
        feels like : night {dailyWeather.data[0].feels_like.night}
      </p>

    </div>
  )

}