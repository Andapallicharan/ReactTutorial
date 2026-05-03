import React, { use } from "react";
import Chaitanyapri from "./Chaitanyapri";
import { TrainerContext } from "./Instamart";

const VictorialMemorial = () => {
  let trainers = use(TrainerContext);
  console.log(trainers);
  return (
    <>
      <Chaitanyapri />
      <ol>
        {trainers.map((ele, ind) => {
          return <li key={ind}>{ele}</li>;
        })}
      </ol>
    </>
  );
};

export default VictorialMemorial;
