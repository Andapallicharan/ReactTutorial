import React from "react";
import { useNavigate } from "react-router-dom";
const Home = () => {
  let navigate = useNavigate();
  let handleNavigate = () => {
    navigate("/services");
  };
  return (<>
      <h1>Home</h1>
      <button onClick={handleNavigate}>Go to services</button>
    </>
  )};
export default Home;
