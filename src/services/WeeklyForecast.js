const API_KEY = import.meta.env.VITE_API_KEY;

/**
 * Returns an array of objects containing the high and low temperature for the next 7 days including the current day
 * @returns {[Object]}
 */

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


