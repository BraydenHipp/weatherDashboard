const API_KEY = import.meta.env.VITE_API_KEY;
// TODO last step: get the highs and lows for the next 7 days and render them on the page

export const fetchWeeklyForecast = async (lat, lon) => {

  try {
    const response = await fetch(
    `https://api.openweathermap.org/data/4.0/onecall/timeline/1day?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    );

    const data = await response.json();

    

    return data;
  } catch (error) {
    console.error("Error fetching 7 day forecast", error);
  }

}


