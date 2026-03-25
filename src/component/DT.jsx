import React, { useState, useEffect } from 'react'

const DT = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000); // Update every second

    return () => clearInterval(timer);
  }, []);

  const day = currentTime.toLocaleString('en-US', { weekday: 'short' }).toLowerCase();
  const date = currentTime.getDate();
  const time = currentTime.toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();
  const formattedDateTime = `${day} ${date} ${time}`;

  return (
    <div>
      {formattedDateTime}
    </div>
  )
}

export default DT
 
