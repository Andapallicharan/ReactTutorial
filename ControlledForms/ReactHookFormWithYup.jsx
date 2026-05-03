import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
const ReactHookFormWithYup = () => {
  let schema = yup.object({
    name: yup.string().required("Name is Required").min(3, "Please Enter atleast 3 characters"),
    email: yup.string().required("Email is Required").email("Invalid Email"),
    password: yup.string().required("Password is Required").min(6, "Please enter atleast 6 characters"),
    phone: yup.string().required().matches(/^[0-9]{10}$/,"Please Check ur phone Number"),
    dob: yup.string().required("DOB is Required"),
    gender: yup.string().required("Gender is Required"),
    skills: yup.array().min(2, "Please select atleast two skills"),
    country: yup.string().notOneOf(["---Select Country---"], "select a valid country").required("please select a country"),
    feedback: yup.string().required("Feedback is Required").min(10, "Please enter min of 10 characters").max(50, "Please enter below 50 characters"),
    photo: yup.string().required("Name is Required"),
  });
  let {register,handleSubmit,formState: { errors }} = useForm({resolver: yupResolver(schema)});
  const finalSubmit = (data) => {console.log(data);};
  return (
    <form onSubmit={handleSubmit(finalSubmit)}>
      <fieldset><legend>Registration Form ❤️</legend>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" {...register("name")} />
        <p style={{ color: "red" }}>{errors.name?.message}</p><br /><br />
        <label htmlFor="email">Email</label>
        <input type="email" id="email" {...register("email")} />
        <p style={{ color: "red" }}>{errors.email?.message}</p><br /><br />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" {...register("password")} />
        <p style={{ color: "red" }}>{errors.password?.message}</p><br /><br />
        <label htmlFor="phone">Phone</label>
        <input type="tel" id="phone" {...register("phone")} />
        <p style={{ color: "red" }}>{errors.phone?.message}</p><br /><br />
        <label htmlFor="dob">Dob</label>
        <input type="datetime-local" id="dob" {...register("dob")} />
        <p style={{ color: "red" }}>{errors.dob?.message}</p><br /><br />
        <label htmlFor="gender">Gender</label>
        <input type="radio" id="male" value="male" {...register("gender")} />
        <label htmlFor="male">Male</label>
        <input type="radio" id="female" value="female" {...register("gender")}/>
        <label htmlFor="female">Female</label>
        <p style={{ color: "red" }}>{errors.gender?.message}</p><br /><br />
        <label htmlFor="feedback">Feedback</label>
        <textarea id="feedback" rows="10" cols="50" {...register("feedback")}></textarea>
        <p style={{ color: "red" }}>{errors.feedback?.message}</p><br /><br />
        <label htmlFor="photo">Upload Photo</label>
        <input type="file" id="photo" {...register("photo")} />
        <p style={{ color: "red" }}>{errors.photo?.message}</p><br /><br />
        <label htmlFor="skills">Skills</label>
        <input type="checkbox" id="html" value="Html" {...register("skills")} />
        <label htmlFor="html">Html</label>
        <input type="checkbox" id="css" value="css" {...register("skills")} />
        <label htmlFor="css">Css</label>
        <input type="checkbox" id="js" value="js" {...register("skills")} />
        <label htmlFor="js">Js</label>
        <p style={{ color: "red" }}>{errors.skills?.message}</p>
        <input type="checkbox" id="reactjs" value="reactjs" {...register("skills")} />
        <label htmlFor="reactjs">Reactjs</label><br /><br />
        <label htmlFor="country">Country</label>
        <select id="country" {...register("country")}>
          <option>---Select Country---</option>
          <option>India</option> <option>Israel</option><option>Russia</option></select>
        <p style={{ color: "red" }}>{errors.country?.message}</p>
        <input type="submit" value="Register" />
        <input type="reset" />
      </fieldset>
    </form>)};
export default ReactHookFormWithYup;
