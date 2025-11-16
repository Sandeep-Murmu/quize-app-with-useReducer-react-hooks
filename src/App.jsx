import { useEffect, useReducer, useRef } from "react";
import insertAnswer from "./utilities/insertAnswer";

const url = "http://localhost:3001/questions";
// const url = "https://openb.com/api.php?amount=10&category=30";
const SECONDS_PER_QUESTION = 30;

const initialState = {
  status: "loading",
  questionItemList: [],
  questionIndex: 0,
  currentQuestion: null,
  options: null,
  totalQuestion: null,
  timeRemaining: null,
  score: 0,
  highScore: 0,
};

function Reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        status: "ready",
        questionItemList: action.payload,
      };

    case "dataFailed":
      return {
        ...state,
        status: "error",
        errorMessage: action.payload,
      };

    case "start":
      console.log(state);
      return {
        ...state,
        status: "active",
        timeRemaining: state.questionItemList.length * SECONDS_PER_QUESTION,
        totalQuestion: state.questionItemList.length,
        currentQuestion: state.questionItemList[state.questionIndex],
        options: insertAnswer(
          state.questionItemList[state.questionIndex].correct_answer,
          state.questionItemList[state.questionIndex].incorrect_answers
        ),
      };

    case "setOptions":
      return {
        ...state,
        options: action.payload,
      };

    case "answerGiven":
      return {
        ...state,
        score:
          state.currentQuestion.correct_answer === action.payload
            ? state.score + 4
            : state.score,
      };

    case "nextQuestion":
      return {
        ...state,
        currentQuestion: state.questionItemList[state.questionIndex + 1],
      };

    case "finish":
      return {
        ...state,
        status: "complete",
        highScore:
          state.highScore < state.score ? state.score : state.highScore,
      };

    case "error":
      return {
        ...state,
        status: "error",
      };
  }
}

function App() {
  const [
    {
      status,
      currentQuestion,
      options,
      timeRemaining,
      totalQuestion,
      score,
      highScore,
    },
    dispatch,
  ] = useReducer(Reducer, initialState);

  useEffect(function () {
    const fetchQuestion = async function () {
      try {
        const res = await fetch(url);

        if (!res.ok) throw new Error("unable to fetch");

        const data = await res.json();
        dispatch({ type: "dataReceived", payload: data });
      } catch (err) {
        console.error(err.message);
        dispatch({ type: "dataFailed", payload: err.message });
      }
    };

    fetchQuestion();
  }, []);


  return (
    <>
      <h1>Quize</h1>
      {/* if error display error message */}
      {status === "error" && <h2>something went wrong</h2>}

      {/* if ready display start button to star the quize */}
      {status === "ready" && (
        <button
          onClick={() => {
            dispatch({ type: "start" });
          }}
        >
          Start
        </button>
      )}

      {status === "active" && (
        <div>
          <h2>{currentQuestion.question}</h2>
          
          <ul>
            {options.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default App;
