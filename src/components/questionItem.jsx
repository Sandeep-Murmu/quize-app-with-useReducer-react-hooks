import insertAnswer from "../utilities/insertAnswer";

function QuestionItem({ questionItem, lastQuestion, dispatch }) {
  console.log(lastQuestion);
  const question = questionItem.question;
  const options = insertAnswer(
    questionItem.correct_answer,
    questionItem.incorrect_answers
  );

  return (
    <div>
      <h2>{question}</h2>
      <ul>
        {options.map((option, i) => (
          //   <li key={i} onClick={() => handleAnswer(option)}>
          <li
            key={i}
            onClick={() =>
              lastQuestion
                ? dispatch({ type: "finish" })
                : dispatch({ type: "answerGiven", payload: option })
            }
          >
            {i + 1}. {option}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuestionItem;
