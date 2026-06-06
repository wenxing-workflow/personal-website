import { Component } from "react";

// Contains runtime errors (e.g. a WebGL/physics hiccup in the lanyard) so one
// throw degrades gracefully instead of blanking the whole page. `fallback` is
// rendered in place of the children when an error is caught.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.warn("Contained error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
