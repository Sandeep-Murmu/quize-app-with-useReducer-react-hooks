import Button from "./button";

function Finish({ highScore, dispatch }) {
  return (
    <div>
      <h2>Quize finished</h2>
      <Button event={dispatch} content={"Start again"} />

      <p>The highscore is: {highScore}</p>
    </div>
  );
}

export default Finish;
