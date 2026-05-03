import React from "react";

const NormalComp = ({ trainerName }) => {
  console.log("NormalComp rendering ...");
  return <div>NormalComp-{trainerName}</div>;
};

export default NormalComp;
