import React, { useContext } from "react";
import { GulabJamunContext, IceCreamContext } from "./Instamart";

const Dilshuknagar = () => {
  let data1 = useContext(IceCreamContext);
  let data2 = useContext(GulabJamunContext);
  return (
    <div>
      Dilshuknagar - {data1}-{data2}
    </div>
  );
};

export default Dilshuknagar;
