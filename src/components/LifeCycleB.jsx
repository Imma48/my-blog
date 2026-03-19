import { Component } from "react";

class LifeCycleB extends Component {
  constructor(props) {
    console.log("Constructor method in LifeCycleB");
    super(props);

    this.state = {};
  }
  //Mounting phase
  static getDerivedStateFromProps(props, state) {
    console.log("getDerivedStateFromProps in LifeCycleB");
    return null;
  }

  componentDidMount() {
    console.log("componentDidMount in LifeCycleB");
  }

  //Updating Phase
  shouldComponentUpdate() {
    console.log("shouldComponentUpdate in LifeCycleB");
  }
  getSnapshotBeforeUpdate() {
    console.log("getSnapshotBeforeUpdate in LifeCycleB");
    return true;
  }
  componentDidUpdate() {
    console.log("componentDidUpdate in LifeCycleB");
    return true;
  }
  render() {
    return <div></div>;
  }
}

export default LifeCycleB;
