// Each component has a low and high for each day of the week
// What is passed in is a singular day
export function SevenDayForecastComponent( { dailyForcast } ) {

  return (
    <div className="seven-day-forecast">
      <p>
        { dailyForcast.temp.min }
      </p>
      <p>
        { dailyForcast.temp.max }
      </p>
    </div>
  )

}