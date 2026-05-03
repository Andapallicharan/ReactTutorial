import React, { memo } from "react";

const Title = () => {
  console.log("useCallback is running ....");
  return <div>useCallBack()</div>;
};

export default memo(Title);
