const API_KEY = import.meta.env.VITE_API_KEY;

/**
 * Fetches weather data based on a specific lat and lon
 * @returns {Promise<Object>}
 */

export const fetchCurrentWeather = async () => {
    let lat = 40.0456;
    let lon = -86.0087;    

    try {
    const response = await fetch(
        `https://api.openweathermap.org/data/4.0/onecall/current?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    )

    const data = response.json();
    return data;

    } catch (error) {
    console.error('Error fetching data', error);
    }
};

  
