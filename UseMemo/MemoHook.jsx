import React, { useMemo, useState } from "react";
const MemoHook = () => {
  let [age, setAge] = useState(25);
  let [salary, setSalary] = useState(10000);
  let handleAge = () => {
    setAge(age + 1);
  };
  let isAgeEven = useMemo(() => {
    let i = 1;
    while (i < 1000000000) i++;
    return age % 2;
  }, [age]);
  return (
    <div>
      <h1>MemoHook</h1>
      <p>age:{age}</p>
      <button onClick={handleAge}>Click</button>
      <h2>{isAgeEven == 1 ? "Even" : "Odd"}</h2>
      <p>salary:{salary}</p>
      <button onClick={() => setSalary(salary + 1000)}>Click</button>
    </div>
  )}
export default MemoHook;
