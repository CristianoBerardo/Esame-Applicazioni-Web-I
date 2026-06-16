import { useEffect, useState } from "react";
import { IoTimerOutline } from "react-icons/io5";
import { TEMPO_GIOCO } from "../config/start_game";

export default function Timer({ handleTimerOver }) {
  const [timer, setTimer] = useState([TEMPO_GIOCO]);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer > 0) {
          return prevTimer - 1;
        } else {
          clearInterval(countdown);
          handleTimerOver();
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [timer, handleTimerOver]);
  return (
    <div className="d-flex align-items-center">
      <IoTimerOutline size={25} className="me-1" /> : {timer}s
    </div>
  );
}
