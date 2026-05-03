import React, { useRef } from "react";
const RefExamples = () => {
  let nameRef = useRef();
  let emailRef = useRef();
  let passwordRef = useRef();
  let videoRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value);
    console.log(emailRef.current.value);
    console.log(passwordRef.current.value);
  };
  const handlePlay = () => {
    videoRef.current.play();
  };
  const handlePause = () => {
    videoRef.current.pause();
  };
  const handleName = () => {
    nameRef.current.focus();
  };
  const handleEmail = () => {
    emailRef.current.focus();
  };
  const handlePass = () => {
    passwordRef.current.focus();
  };
  return (
    <>
      //...Example1...
      <form onSubmit={handleSubmit}>
        <legend>Registration Form 🔥</legend>
        <br />
        <label htmlFor="name">Full Name</label>
        <input type="text" id="name" ref={nameRef} />
        <label htmlFor="email">Email</label>
        <input type="email" id="email" ref={emailRef} />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" ref={passwordRef} />
        <input type="submit" value="Register" />
      </form>
      //Example2
      <div>
        <legend>Handle Video using Ref(useRef)</legend>
        <video src="https://www.w3schools.com/html/mov_bbb.mp4" ref={videoRef} height={300}></video>
        <br />
        <button onClick={handlePlay}>Play</button>
        <br />
        <button onClick={handlePause}>Pause</button>
        <br />
        <button onClick={handleName}>click to Focus Name</button>
        <br />
        <button onClick={handleEmail}>click to Focus Email</button>
        <br />
        <button onClick={handlePass}>click to Focus Password</button>
        <br />
      </div>
    </>)};export default RefExamples;
