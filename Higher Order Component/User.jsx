import Hoc from "./Hoc";
const User = ({ name, age, subject }) => {
  return (
    <div>
      <h1>My Name is:{name}</h1>
      <p>I am {age} Years Old.</p>
      <p>I Love {subject}.</p>
    </div>
  );
};

export default Hoc(User);
