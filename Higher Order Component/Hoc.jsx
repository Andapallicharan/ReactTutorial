const Hoc = (Comp) => {
  return () => {
    return <Comp name="charan" age={25} subject="ReactJs" />;
  };
};

export default Hoc;
