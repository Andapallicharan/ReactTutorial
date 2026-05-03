import React, { useState } from "react";

const MultiTypeControlledForm = () => {
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    skills: [],
    gender: "",
    phone: "",
    country: "",
    feedback: "",
    photo: "",
  });
  let {
    name,
    email,
    password,
    phone,
    dob,
    gender,
    feedback,
    photo,
    skills,
    country,
  } = formData;
  let changeNameHandler = (e) => {
    setFormData({ ...formData, name: e.target.value });
  };
  let changeEmailHandler = (e) => {
    setFormData({ ...formData, email: e.target.value });
  };
  let changePassHandler = (e) => {
    setFormData({ ...formData, password: e.target.value });
  };
  let changePhoneHandler = (e) => {
    setFormData({ ...formData, phone: e.target.value });
  };
  let changeDobHandler = (e) => {
    setFormData({ ...formData, dob: e.target.value });
  };
  let changeFeedbackHandler = (e) => {
    setFormData({ ...formData, feedback: e.target.value });
  };
  let changePhotoHandler = (e) => {
    setFormData({ ...formData, photo: e.target.files[0].name });
  };
  let changeGenderHandler = (e) => {
    setFormData({ ...formData, gender: e.target.value });
  };
  let changeCountryHandler = (e) => {
    setFormData({ ...formData, country: e.target.value });
  };
  let changeSkillsHandler = (e) => {
    if (e.target.checked) {
      setFormData({ ...formData, skills: [...skills, e.target.value] });
    } else {
      setFormData({
        ...formData,
        skills: skills.filter((ele) => ele != e.target.value),
      });
    }
  };
  let submitHandler = (e) => {
    e.preventDefault();
    console.log(formData);
  };
  return (
    <form onSubmit={submitHandler}>
      <fieldset>
        <legend>Registration Form ❤️</legend>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={changeNameHandler}
        />
        <br />
        <br />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={changeEmailHandler}
        />
        <br />
        <br />
        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={changePassHandler}
        />
        <br />
        <br />
        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          name="phone"
          value={phone}
          onChange={changePhoneHandler}
        />
        <br />
        <br />
        <label htmlFor="dob">Dob</label>
        <input
          type="datetime-local"
          name="dob"
          value={dob}
          onChange={changeDobHandler}
        />
        <br />
        <br />
        <label htmlFor="gender">Gender</label>
        <input
          type="radio"
          name="gender"
          value="male"
          onChange={changeGenderHandler}
        />
        <label htmlFor="male">Male</label>
        <input
          type="radio"
          name="gender"
          value="female"
          onChange={changeGenderHandler}
        />
        <label htmlFor="female">Female</label>
        <br />
        <br />
        <label htmlFor="feedback">Feedback</label>
        <textarea
          name="feedback"
          value={feedback}
          rows="10"
          cols="50"
          onChange={changeFeedbackHandler}
        ></textarea>
        <br />
        <br />
        <label htmlFor="photo">Upload Photo</label>
        <input type="file" name="photo" onChange={changePhotoHandler} />
        <br />
        <br />
        <label htmlFor="skills">Skills</label>
        <input
          type="checkbox"
          name="skills"
          value="Html"
          onChange={changeSkillsHandler}
        />
        <label htmlFor="html">Html</label>
        <input
          type="checkbox"
          name="skills"
          value="css"
          onChange={changeSkillsHandler}
          r
        />
        <label htmlFor="css">Css</label>
        <input
          type="checkbox"
          name="skills"
          value="js"
          onChange={changeSkillsHandler}
        />
        <label htmlFor="js">Js</label>
        <input
          type="checkbox"
          name="skills"
          value="reactjs"
          onChange={changeSkillsHandler}
        />
        <label htmlFor="reactjs">Reactjs</label>
        <br />
        <br />
        <label htmlFor="country">Country</label>
        <select name="country" value={country} onChange={changeCountryHandler}>
          <option>---Select Country---</option>
          <option>India</option>
          <option>Israel</option>
          <option>Russia</option>
        </select>
        <input type="submit" value="Register" />
        <input type="reset" />
      </fieldset>
    </form>
  );
};
export default MultiTypeControlledForm;
