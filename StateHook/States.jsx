import React, { useState } from "react";

const States = () => {
  let [StudentName, setStudentName] = useState(true);
  let HandleStudent = () => {
    // setStudentName(
    //   StudentName.map((ele) => {
    //     ele == "pavan";
    //   }),
    // );
    setStudentName(!StudentName);
  };
  let Increment = () => {};
  let Decrement = () => {};
  return (
    <div>
      <p>{StudentName ? "pavan" : "monty"}</p>
      <button onClick={HandleStudent}>click</button>
      <p>{number}</p>
      <button onClick={Increment}>Increment</button>
      <button onClick={Decrement}>Decrement</button>
    </div>
  );
};

export default States;
