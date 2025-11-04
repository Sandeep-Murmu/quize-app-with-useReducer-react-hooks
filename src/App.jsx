import { useEffect, useReducer, useState } from "react";

const url = "https://opentdb.com/api.php?amount=10&category=30";
const SECONDS_PER_QUESTION = 1;

const initialState = {
  status: "loading",
  questionItemList: [],
  questionIndex: 0,
  currentQuestion: null,
  correctAnswer: null,
  incorrectAnswer: null,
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
        questionItemLIst: action.payload,
      };

    case "dataFailed":
      return {
        ...state,
        status: "errro",
      };

    case "start":
      return {
        ...state,
        status: "active",
        timeRemaining: state.questionItemLIst.length * SECONDS_PER_QUESTION,
        currentQuestion: state.questionItemList[state.questionIndex],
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
        highScore:
          state.highScore < state.score ? state.score : state.highScore,
      };
  }
}

function App() {
  const [questionList, setQuestionList] = useState([]);

  const [initialState, dispatch] = useReducer(Reducer, initialState);

  useEffect(function () {
    const fetchQuestion = async function () {
      try {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data.results);
        setQuestionList(data.results);
      } catch (err) {
        console.error(err);
      }
    };

    fetchQuestion();
  }, []);

  return (
    <>
      <h1>Quize</h1>
      {questionList.map((questionItem) => (
        <h2>{questionItem.question}</h2>
      ))}
    </>
  );
}

export default App;
