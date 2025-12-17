import { Component } from "react";

export class ErrorBoundary extends Component {
  state = { hasError: false, message: "" };

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-screen">
          <div className="error-card">
            <span className="error-icon">💀</span>
            <h2 className="error-title">Something crashed</h2>
            <p className="error-msg">{this.state.message}</p>
            <button className="play-btn" onClick={() => this.setState({ hasError: false })}>
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
