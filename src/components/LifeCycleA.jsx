import { Component } from "react";
import LifeCycleB from "./LifeCycleB";

class LifeCycleA extends Component {
  constructor(props) {
    console.log("Constructor method in LifeCycleA");
    super(props);

    this.state = {
      hasName: "John",
    };
  }
  //Mounting phase
  static getDerivedStateFromProps(props, state) {
    console.log("getDerivedStateFromProps in LifeCycleA");
    return null;
  }

  componentDidMount() {
    console.log("componentDidMount in LifeCycleA");
  }

  //Updating Phase
  shouldComponentUpdate() {
    console.log("shouldComponentUpdate in LifeCycleA");
    return null;
  }
  getSnapshotBeforeUpdate() {
    console.log("getSnapshotBeforeUpdate in LifeCycleA");
    return null;
  }
  componentDidUpdate() {
    console.log("componentDidUpdate in LifeCycleA");
    return true;
  }

  changeState = () => {
    this.setState({
      hasName: "John",
    });
  };
  render() {
    return (
      <div>
        <LifeCycleB />
        <button onClick={this.changeState}>Change State</button>
      </div>
    );
  }
}

export default LifeCycleA;
