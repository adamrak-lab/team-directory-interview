import React, { useState, useEffect } from "react";

export default function SessionTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setSeconds(seconds + 1);
    }, 1000);
  }, []);

  return <footer className="timer">You have been here for {seconds}s</footer>;
}
