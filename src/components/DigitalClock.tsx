import React, { useEffect, useState } from "react";

type Props = {};

const DigitalClock = (props: Props) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function formattedTime(date: Date) {
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    const ampm = `${hours > 12 ? 'PM' : 'AM'}`
    return `${hours}:${minutes}:${seconds} ${ampm}`;
  }

  return (
    <div>
      <h1>Digital Clock</h1>
      <div>
        {formattedTime(time)}
      </div>
    </div>
  );
};

export default DigitalClock;
