import React, { useState } from "react";
//!SingleTypeControlledForm
const SingleTypeControlledForm = () => {
  let [formData, setFormData] = useState({name: "",email: "",password: "",phone: "",dob: "",gender: "",skills: [],country: "",feedback: "",photo: ""});
  let {name,email,password,phone,dob,gender,skills,country,feedback,photo} = formData;
  let changeHandler = (e) => {
    let { name, value, files, type, checked } = e.target;
    if (type == "checkbox") {
      if (checked) {
        setFormData({ ...formData, [name]: [...skills, value] });
      } else {
        setFormData({...formData,[name]: skills.filter((ele) => ele != value),
        })}
    } else if (type == "file") {
      setFormData({ ...formData, [name]: files[0].name });
    } else {
      setFormData({ ...formData, [name]: value });
    }};
  let submitHandler = (e) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <form onSubmit={submitHandler}>
      <fieldset><legend>Registration Form ❤️</legend>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" value={name} onChange={changeHandler} /><br /><br />
        <label htmlFor="email">Email</label>
        <input type="email" name="email" value={email} onChange={changeHandler} /><br /><br />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" value={password} onChange={changeHandler} /><br /><br />
        <label htmlFor="phone">Phone</label>
        <input type="tel" name="phone" value={phone} onChange={changeHandler} /><br /><br />
        <label htmlFor="dob">Dob</label>
        <input type="datetime-local" name="dob" value={dob} onChange={changeHandler} /><br /><br />
        <label htmlFor="gender">Gender</label>
        <input type="radio" name="gender" value="male" onChange={changeHandler} />
        <label htmlFor="male">Male</label>
        <input type="radio" name="gender" value="female" onChange={changeHandler} />
        <label htmlFor="female">Female</label><br /><br />
        <label htmlFor="feedback">Feedback</label>
        <textarea name="feedback" value={feedback} rows="10" cols="50" onChange={changeHandler} ></textarea><br /><br />
        <label htmlFor="photo">Upload Photo</label>
        <input type="file" name="photo" onChange={changeHandler} /><br /><br />
        <label htmlFor="skills">Skills</label>
        <input type="checkbox" name="skills" value="Html" onChange={changeHandler} />
        <label htmlFor="html">Html</label>
        <input type="checkbox" name="skills" value="css" onChange={changeHandler} />
        <label htmlFor="css">Css</label>
        <input type="checkbox" name="skills" value="js" onChange={changeHandler} />
        <label htmlFor="js">Js</label>
        <input type="checkbox" name="skills" value="reactjs" onChange={changeHandler} />
        <label htmlFor="reactjs">Reactjs</label><br /><br />
        <label htmlFor="country">Country</label>
        <select name="country" value={country} onChange={changeHandler}>
          <option>---Select Country---</option>
          <option>India</option> <option>Israel</option><option>Russia</option></select>
        <input type="submit" value="Register" />
        <input type="reset" />
      </fieldset>
    </form>
  );
};

export default SingleTypeControlledForm;
