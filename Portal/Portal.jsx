import React from "react";
import { createPortal } from "react-dom";
const Portal = () => {
  return createPortal(
    <div>
      <h1>Portal Component</h1>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Assumenda
        laborum quis dignissimos cupiditate vero culpa praesentium.
      </p>
      <button>Portal Click</button>
    </div>,
    document.getElementById("portal"),
  );
};

export default Portal;
