import React, { useEffect } from "react";

const EffectUnMount = () => {
  //#Case4 - With Cleaup Function
  useEffect(() => {
    return () => {
      console.log("useEffect Running like componentWillUnMount Method");
    };
  }, []);
  return <div>EffectUnMount</div>;
};

export default EffectUnMount;
