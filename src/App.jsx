import { useEffect, useReducer } from "react";
import QuestionItem from "./components/questionItem";
import Timer from "./components/timer";
import Error from "./components/error";
import Finish from "./components/finish";
import Button from "./components/button";

const url = "http://localhost:3001/questions";
// const url = "https://openb.com/api.php?amount=10&category=30";
const SECONDS_PER_QUESTION = 30;

const initialState = {
  status: "loading",
  questions: [],
  index: null,
  currentQuestion: null,
  options: null,
  totalQuestion: null,
  timeRemaining: null,
  score: null,
  highScore: 0,
};

function Reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        status: "ready",
        questions: action.payload,
      };

    case "dataFailed":
      return {
        ...state,
        status: "error",
        errorMessage: action.payload,
      };

    case "start":
      return {
        ...state,
        status: "active",
        timeRemaining: state.questions.length * SECONDS_PER_QUESTION,
        totalQuestion: state.totalQuestion || state.questions.length,
        index: 0,
        score: 0,
      };

    case "answerGiven":
      return {
        ...state,
        score:
          state.questions[state.index].correct_answer === action.payload
            ? state.score + 10
            : state.score,
        index: state.index + 1,
      };

    case "finish":
      return {
        ...state,
        status: "finished",
        highScore:
          state.score > state.highScore ? state.score : state.highScore,
      };
  }
}

function App() {
  const [{ status, questions, index, highScore }, dispatch] = useReducer(
    Reducer,
    initialState
  );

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
      {status === "error" && <Error message={"Something went wrong"} />}

      {/* if ready display start button to star the quize */}
      {status === "ready" && <Button event={dispatch} content={"Start"} />}
      {/* display question and options */}
      {status === "active" && (
        <>
          <Timer seconds={20} dispatch={dispatch} />
          <QuestionItem
            questionItem={questions[index]}
            lastQuestion={index === questions.length - 1}
            dispatch={dispatch}
          />
        </>
      )}

      {/* display finished screen */}
      {status === "finished" && (
        <Finish dispatch={dispatch} highScore={highScore} />
      )}
    </>
  );
}

export default App;
