import Hoc from "./Hoc";
const Trainer = ({ name}) => {
  return (
    <div>
      <h1>Trainer:{name}</h1>
    </div>
  );
};

export default Hoc(Trainer);
