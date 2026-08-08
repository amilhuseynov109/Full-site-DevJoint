import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-card">
          <h3>Sistemdə lokal xəta baş verdi</h3>
          <p>{this.state.error?.message || 'Gözlənilməz xəta'}</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="btn-secondary"
          >
            Yenidən cəhd et
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}