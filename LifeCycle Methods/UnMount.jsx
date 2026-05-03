import React, { Component } from "react";

export default class UnMount extends Component {
  componentWillUnmount(){
    console.log("ComponentDidUnMount Method Running...")
  }
  render() {
    return <div>UnMount</div>;
  }
}
