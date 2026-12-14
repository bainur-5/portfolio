import { Component } from "react";
// The portfolio and contact links stay usable if WebGL or the model cannot load.
export default class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}
