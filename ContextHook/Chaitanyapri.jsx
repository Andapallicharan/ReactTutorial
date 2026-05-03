import React, { use } from "react";
import Dilshuknagar from "./Dilshuknagar";
import { MultipleContexts } from "./Instamart";

const Chaitanyapri = () => {
  let products = use(MultipleContexts);
  console.log(products);
  let { item1, item2, item3 } = products;
  return (
    <>
      <Dilshuknagar />
      <ul>
        <li>{item1}</li>
        <li>{item2}</li>
        <li>{item3}</li>
      </ul>
    </>
  );
};

export default Chaitanyapri;
