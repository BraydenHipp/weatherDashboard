const API_KEY = import.meta.env.VITE_API_KEY;

/**
 * Fetches weather data based on a specific lat and lon
 * @returns {Promise<Object>}
 */

export const fetchCurrentWeather = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/4.0/onecall/current?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    )

  const data = response.json();
  console.log(data);
  return data;

  } catch (error) {
    console.error('Error fetching data', error);
  } 
};


  
