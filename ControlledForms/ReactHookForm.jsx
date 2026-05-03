// import React from "react";
import { useForm } from "react-hook-form";
const ReactHookForm = () => {
  let { handleSubmit, register } = useForm();
  const finalSubmit = (data) => {
    console.log(data);
  };
  return (
    <form onSubmit={handleSubmit(finalSubmit)}>
      <fieldset>
        <legend>Registration Form ❤️</legend>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" {...register("name")} />
        <br />
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" id="email" {...register("email")} />
        <br />
        <br />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" {...register("password")} />
        <br />
        <br />
        <label htmlFor="phone">Phone</label>
        <input type="tel" id="phone" {...register("phone")} />
        <br />
        <br />
        <label htmlFor="dob">Dob</label>
        <input type="datetime-local" id="dob" {...register("dob")} />
        <br />
        <br />
        <label htmlFor="gender">Gender</label>
        <input type="radio" id="male" value="male" {...register("gender")} />
        <label htmlFor="male">Male</label>
        <input
          type="radio"
          id="female"
          value="female"
          {...register("gender")}
        />
        <label htmlFor="female">Female</label>
        <br />
        <br />
        <label htmlFor="feedback">Feedback</label>
        <textarea
          id="feedback"
          rows="10"
          cols="50"
          {...register("feedback")}
        ></textarea>
        <br />
        <br />
        <label htmlFor="photo">Upload Photo</label>
        <input type="file" id="photo" {...register("photo")} />
        <br />
        <br />
        <label htmlFor="skills">Skills</label>
        <input type="checkbox" id="html" value="Html" {...register("skills")} />
        <label htmlFor="html">Html</label>
        <input type="checkbox" id="css" value="css" {...register("skills")} />
        <label htmlFor="css">Css</label>
        <input type="checkbox" id="js" value="js" {...register("skills")} />
        <label htmlFor="js">Js</label>
        <input
          type="checkbox"
          id="reactjs"
          value="reactjs"
          {...register("skills")}
        />
        <label htmlFor="reactjs">Reactjs</label>
        <br />
        <br />
        <label htmlFor="country">Country</label>
        <select id="country" {...register("country")}>
          <option>---Select Country---</option>
          <option>India</option> <option>Israel</option>
          <option>Russia</option>
        </select>
        <input type="submit" value="Register" />
        <input type="reset" />
      </fieldset>
    </form>
  );
};
export default ReactHookForm;
