import React, { Component } from "react";
export default class NormalComp extends Component {
  constructor() {super();
    this.state = {
      name: "Monty",
    }}
  render() {
  console.log("NormalComponent rendering");
    return (
      <div>
        <h1>NormalComp</h1>
        <p>{this.state.name}</p>
        <button onClick={() => this.setState({ name: "Rahul" })}>Normal Component</button>
      </div>
    )}}
