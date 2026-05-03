//!Syntax - Let[(variable, setvariable)] = useState(initialValue);
//@Ex1
import React, { useState } from "react";
const State = () => {
  let [count, setCount] = useState(0);
  let Increment = () => {
    setCount(count + 1);
  };
  let Decrement = () => {
    setCount(count - 1);
  };
  let Reset = () => {
    setCount(0);
  };
  return (
    <div>
      <h1>Counter</h1>
      <p>{count}</p>
      <button onClick={Increment}>Increment</button>
      <button onClick={Decrement}>Decrement</button>
      <button onClick={Reset}>Reset</button>
    </div>
  );
};
export default State;
