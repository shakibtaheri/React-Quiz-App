import Loader from "./Loader.js";
import Error from "./Error.js";
import StartScreen from "./StartScreen.js";
import Progress from "./Progress.js";
import Question from "./Question.js";
import Footer from "./Footer.js";
import Timer from "./Timer.js";
import NextButton from "./NextButton.js";
import FinishScreen from "./FinishScreen.js";

import { useQuestions } from "../context/QuestionContext";

function Main() {
  const { status, message } = useQuestions();
  return (
    <main className="main">
      {status === "loading" && <Loader />}
      {status === "error" && <Error>❗ERROR: {message} ❌</Error>}
      {status === "ready" && <StartScreen />}
      {status === "active" && (
        <>
          <Progress />
          <Question />
          <Footer>
            {/* <Timer /> */}
            <NextButton />
          </Footer>
        </>
      )}

      {status === "finish" && <FinishScreen />}
    </main>
  );
}

export default Main;
