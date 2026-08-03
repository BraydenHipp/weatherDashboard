const API_KEY = import.meta.env.VITE_API_KEY;

/**
 * Returns the latitude and longitude of a given city name and state code stored in an object
 * @returns {Object}
 */

export const fetchGeolocation = async (cityName, stateCode) => {
    
    try {
        const response = await fetch(
            `http://api.openweathermap.org/geo/1.0/direct?q=${cityName},${stateCode},1&limit=1&appid=${API_KEY}`
        );

        const data = response.json();
        return data;

    } catch (error) {
        console.error('Error fetching geolocation data', error);
    }

}