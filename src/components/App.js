// import { useEffect, useReducer } from "react";
import Headers from "./Header.js";
import Main from "./Main.js";

import { QuestionContext, useQuestions } from "../context/QuestionContext.js";

export default function App() {
  return (
    <div className="app">
      <QuestionContext>
        <Headers />
        <Main></Main>
      </QuestionContext>
    </div>
  );
}
