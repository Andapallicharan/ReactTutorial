import React, { useEffect, useState } from "react";
import EffectUnMount from "./EffectUnMount";
const UseEffectHook = () => {
  let [age, setAge] = useState(25);
  let [salary, setSalary] = useState(25000);
  //!case1 - Without Dependency
  useEffect(() => {
    console.log("useEffect Running like render Method");
  });
  //@case2 - With Empty Dependency
  useEffect(() => {
    console.log("useEffect Running like componentDidMount Method");
  }, []);
  //$case3 - With Dependency
  useEffect(() => {
    console.log("useEffect Runs only when one of its dependency change");
  }, [age]);
  let handleAge = () => {
    setAge(age + 1);
  };
  let handleSalary = () => {
    setSalary(salary + 5000);
  };
  return (
    <div>
      <h1>Age:{age}</h1>
      <button onClick={handleAge}>Increment age</button>
      <h1>Salary:{salary}</h1>
      <button onClick={handleSalary}>Increment Salary</button>
      {salary <= 50000 && <EffectUnMount />}
    </div>
  );
};
export default UseEffectHook;
