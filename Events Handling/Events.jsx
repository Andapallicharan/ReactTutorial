const Events = () => {
  let clickHandler = () => {
    alert("Clicked!!!");
  };
  let ClickForName = (name) => {
    alert(`Hello ${name}`);
  };
  let changeHandler = (e) => {
    console.log(e.target.value);
  };
  let SubmitHandler = (e) => {
    e.preventDefault();
    console.log("Form Submitted!!!");
  };
  return (
    <div>
      <form onSubmit={SubmitHandler}>
        <button onClick={clickHandler}>Click</button>
        <button onClick={() => ClickForName("Rahul")}>Click me</button>
        <input type="text" onChange={changeHandler} placeholder="Enter Any to Change in Console...."/>
        <input type="submit" value="Submit" />
      </form>
    </div>
  )};
export default Events;
