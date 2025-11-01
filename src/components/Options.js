import React from "react";
import { useQuestions } from "../context/QuestionContext";

function Options() {
  const { questions, index: questionIndex, dispatch, answer } = useQuestions();

  // Guard: if questions not loaded yet, don't crash
  if (!questions || questions.length === 0) return null;

  const question = questions[questionIndex];
  const hasAnswered = answer !== null;

  return (
    <div className="options">
      {question.options.map((optionText, optionIndex) => {
        // build className per-button
        let className = "btn btn-option";

        if (hasAnswered) {
          // User already answered
          if (answer === question.correctOption) {
            // User clicked the correct option:
            // only the correct option should be green
            if (optionIndex === question.correctOption)
              className += " correct answer ";
            else className += " wrong ";
            // others stay neutral
          } else {
            // User clicked a wrong option:
            // correct option -> green
            // ALL wrong options -> yellow
            if (optionIndex === question.correctOption)
              className += " correct answer";
            else className += " wrong ";
          }
        } else {
          // Not answered yet: optionally show the tentative selected style
          if (optionIndex === answer) className += " answer";
        }

        return (
          <button
            key={optionIndex}
            className={className}
            disabled={hasAnswered}
            onClick={() =>
              dispatch({ type: "newAnswer", payload: optionIndex })
            }
          >
            {optionText}
          </button>
        );
      })}
    </div>
  );
}

export default Options;
