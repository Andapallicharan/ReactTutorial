import React, { memo } from "react";
const Button = ({ fun, children }) => {
  console.log(`${children} component rendering..`);
  return (
    <div>
      <button onClick={fun}>{children}</button>
    </div>
  )};
export default memo(Button);
