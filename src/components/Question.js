import { useQuestions } from "../context/QuestionContext";
import Options from "./Options";
function Question() {
  const { questions, index } = useQuestions();

  return (
    <div>
      <h4>{questions[index].question}</h4>
      <Options />
    </div>
  );
}

export default Question;
