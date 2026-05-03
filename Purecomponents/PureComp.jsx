import { PureComponent } from "react";
export default class PureComp extends PureComponent {
  constructor() {super();
    this.state = {
      name: "Monty",
    }}
  render() {
    console.log("PureComponent rendering");
    return (
      <div>
        <h1>PureComp</h1>
        <p>{this.state.name}</p>
        <button onClick={() => this.setState({ name: "Rahul" })}>Pure Component
        </button>
      </div>
    )}}
