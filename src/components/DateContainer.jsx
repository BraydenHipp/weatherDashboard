import { useState, useEffect } from "react";

export function DateContainer( { currentWeather } ) {
  
  
  const [date, setNow] = useState(new Date());
  
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  
  
  if (!currentWeather) {
    return null;
  }

  const dateString = date.toDateString();
  const time = date.toLocaleTimeString();

  // Modify the time to strip out the seconds
  const lastIndex = time.lastIndexOf(":");

  let modifiedTime = "";
  for (let i = 0; i < time.length; i++) {
    if (i != lastIndex) {
      modifiedTime += time[i];
    } else {
      i += 2;
    }
  } 

  
  return (
    <div className="date-container">
      <p className="date">
        {dateString} 
      </p>
      <div>
      <p className="time">
        {modifiedTime}
        </p>
      </div>
    </div>
  )
}