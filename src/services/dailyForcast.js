const API_KEY = import.meta.env.VITE_API_KEY;

export const fetchDailyForecast = async (lat, lon) => {

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/4.0/onecall/timeline/1day?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    );
    
    const data = await response.json();
    
    // TODO get the highs and lows for each day
    // let result = {
    //   highs : [],
    //   lows : []
    // }

    // Push the inital date
    //result.highs.push(data[0].temp.max);
    //result.lows.push(data[0].temp.min);

    // Need to do a for loop call
  

    return data;

  } catch (error) {
    console.error('Error fetching daily forecast', error);
  }
}