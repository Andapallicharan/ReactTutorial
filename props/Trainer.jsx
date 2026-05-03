import React from "react";
//!23/03/2026
const Trainer = (anything) => {
  console.log(anything);
  let {
    tname,
    fun,
    age,
    isMarried,
    hasAttitude,
    hasKids,
    skills,
    address: { place, pincode },
  } = anything;
  return (
    <div>
      <h1>Trainer Name: {tname}</h1>
      <h2>Title:{fun()}</h2>
      <p>Age :{age}</p>
      <p>Married:{isMarried ? "Yes" : "No"}</p>
      <p>Attitude:{hasAttitude == undefined && "undefined"}</p>
      <p>Kids:{hasKids == null && "Null"}</p>
      <p>skills:{skills.toString()}</p>
      <p>Place:{place}</p>
      <p>Pincode:{pincode}</p>
    </div>
  );
};

export default Trainer;
