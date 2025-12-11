function Button({ event, content }) {
  return (
    <div>
      <button
        onClick={() => {
          event({ type: "start" });
        }}
      >
        {content}
      </button>
    </div>
  );
}

export default Button;
