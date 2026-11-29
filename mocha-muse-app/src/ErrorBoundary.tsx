import { Component, type ReactNode } from "react";

/* If anything on the page crashes, show a way back instead of a blank screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error(error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash" role="alert">
        <h2>Something went wrong.</h2>
        <p>Sorry, the page hit a problem. Reloading usually fixes it.</p>
        <button className="btn fill" type="button" onClick={() => location.reload()}>Reload the page</button>
      </div>
    );
  }
}
