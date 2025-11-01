import { useEffect } from "react";
import { useQuestions } from "../context/QuestionContext";

function Timer() {
  const { dispatch, secondsRemaining } = useQuestions();

  const min = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;

  useEffect(
    function () {
      const id = setInterval(function () {
        dispatch({ type: "tick" });
      }, 1000);

      return () => clearInterval(id);
    },
    [dispatch]
  );

  return (
    <div className="timer">
      {min < 10 && "0"}
      {min} : {seconds < 10 && "0"}
      {seconds}
    </div>
  );
}

export default Timer;
