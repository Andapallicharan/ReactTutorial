import React from "react";
import { memo } from "react";

const MemoComp = ({ trainerName }) => {
  console.log("MemoComp rendering ....");
  return <div>MemoComp-{trainerName}</div>;
};

export default memo(MemoComp);
