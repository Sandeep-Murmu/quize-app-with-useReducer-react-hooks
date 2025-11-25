import { useEffect, useState } from "react";

function Timer({ seconds, dispatch }) {
  const [tick, setTick] = useState(10);

  useEffect(() => {
    let intervalId;
    if (tick > 0) {
      intervalId = setInterval(() => {
        console.log("interval ran");
        setTick((tick) => tick - 1);
      }, 1000);
    } else {
      dispatch({ type: "finish" });
    }
    return () => clearInterval(intervalId);
  }, [tick]);

  return <div>timer: {tick}</div>;
}

export default Timer;
