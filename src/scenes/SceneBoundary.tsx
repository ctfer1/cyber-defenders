import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

export class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // The accessible 2D scene takes over without interrupting the mission.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
