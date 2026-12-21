export function DateContainer( { currentWeather } ) {

  // lol
  while (currentWeather == null) {
    continue;
  };

  const date = new Date(currentWeather.data[0].dt * 1000).toLocaleString();
  // Modify the date to strip out the seconds
  const lastIndex = date.lastIndexOf(":");

  let modifiedDate = "";
  for (let i = 0; i < date.length; i++) {
    if (i != lastIndex) {
      modifiedDate += date[i];
    } else {
      i += 2;
    }
  } 
  return (
    <div className="date-container">
      <p className="date">
        {modifiedDate}
      </p>
    </div>
  )
}