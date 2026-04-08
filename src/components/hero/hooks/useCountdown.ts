import { useEffect, useState } from "react";
import { getCountdownTime } from "../utils";
import type { CountdownTime } from "../types";

export const useCountdown = (targetDate: Date): CountdownTime => {
  const [time, setTime] = useState<CountdownTime>(() => getCountdownTime(targetDate));

  useEffect(() => {
    setTime(getCountdownTime(targetDate));

    const intervalId = window.setInterval(() => {
      setTime(getCountdownTime(targetDate));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [targetDate]);

  return time;
};
