import React, { useState } from "react";
const ExampleState = () => {
  let [sub, setSub] = useState("______");
  let [IsDark, setIsDark] = useState(false);
  let [fruits, setFruits] = useState(["banana", "berry", "mango"]);
  const [c, sc] = useState({
    count: 0,
  });
  let movie = [
    {
      id: 1,
      movieName: "Arjun Reddy",
      ratings: 10,
    },
    {
      id: 2,
      movieName: "Salaar",
      ratings: 9.6,
    },
    {
      id: 3,
      movieName: "Pushpa",
      ratings: 8.4,
    },
  ];
  const [movies, setmovies] = useState(movie);
  let sub1 = () => {
    setSub("Html");
  };
  let sub2 = () => {
    setSub("Css");
  };
  let sub3 = () => {
    setSub("Js");
  };
  let sub4 = () => {
    setSub("reactJs");
  };
  let handleToggle = () => {
    setIsDark(!IsDark);
  };
  let addApple = () => {
    setFruits([...fruits, "apple"]);
  };
  let removeApple = () => {
    setFruits(fruits.filter((ele) => ele != "apple"));
  };
  let handlecrown = () => {
    setFruits(
      fruits.map((ele) => {
        if (ele == "mango") {
          return "mango 👑";
        } else {
          return ele;
        }
      }),
    );
  };
  let handleCount = () => {
    sc({ ...c, count: c.count + 1 });
  };
  let handleUpdate = () => {
    setmovies(
      movie.map((ele) => {
        if (ele.movieName == "Pushpa") {
          return { ...ele, ratings: 7.5 };
        } else {
          return ele;
        }
      }),
    );
  };
  return (
    <div>
      <h1>Front-end technologies:{sub}</h1>
      <button onClick={sub1}>Html</button>
      <button onClick={sub2}>CSS</button>
      <button onClick={sub3}>Js</button>
      <button onClick={sub4}>ReactJs</button>
      <button onClick={handleToggle}>{IsDark ? "Light 🌞" : "Dark 🌚"}</button>
      <button onClick={addApple}>add apple</button>
      {fruits.map((ele, ind) => (
        <p key={ind}>{ele}</p>
      ))}
      <button onClick={removeApple}>remove apples</button>
      <button onClick={handlecrown}>Update Crown</button>
      <h1>{c.count}</h1>
      <button onClick={handleCount}>Click</button>
      {movies.map((ele) => {
        <div key={ele.id}>
          <h1>Name:{ele.movieName}</h1>
          <p>Ratings:{"⭐".repeat(Math.round(ele.ratings))}</p>
        </div>;
      })}
      <button onClick={handleUpdate}>Update Rating</button>
    </div>
  );
};
export default ExampleState;
