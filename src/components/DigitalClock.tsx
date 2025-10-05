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
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    const ampm = `${hours > 12 ? 'PM' : 'AM'}`

    hours = hours % 12;

    hours = hours ? hours : 12;


    return `${hours.toLocaleString().padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
  }

  return (
    <div className="digital-clock">
      <h1 className="title">Digital Clock</h1>
      <div className="time">
        {formattedTime(time)}
      </div>
    </div>
  );
};

export default DigitalClock;
