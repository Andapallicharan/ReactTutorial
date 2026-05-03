import { Component } from "react";
import UnMount from "./UnMount";
class Lifecycle extends Component {
  constructor() {
    console.log("Constructor Method Running...");
    super();
    this.state = { count: 0 };
  }
  componentDidMount() {
    console.log("ComponentDidMount Method Running...");
  }
  componentDidUpdate() {
    console.log("ComponentDidUpdate Method Running...");
  }
  render() {
    console.log("Render Method Running...");
    return (
      <div>
        <h1>Count:{this.state.count}</h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Click to Increment
        </button>
        {this.state.count <= 5 && <UnMount />}
      </div>
    );
  }
}
export default Lifecycle;
