const insertAnswer = function (ans, arr) {
  const randomIndex = Math.floor(Math.random() * (arr.length + 1));

  const copyArr = [...arr];
  copyArr.splice(randomIndex, 0, ans);
  return copyArr;
};

export default insertAnswer;
