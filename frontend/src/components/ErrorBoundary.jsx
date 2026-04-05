import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[ErrorBoundary] Caught error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <div style={styles.card}>
            <h1 style={styles.title}>Something went wrong</h1>
            <p style={styles.message}>The app encountered an unexpected error. Please reload the page.</p>
            <pre style={styles.errorDetails}>
              {this.state.error?.toString()}
            </pre>
            <button onClick={this.handleReload} style={styles.button}>Reload</button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#0b0b0b',
    padding: '20px'
  },
  card: {
    backgroundColor: '#111',
    border: '1px solid #FFD700',
    borderRadius: '16px',
    padding: '30px',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
    color: '#fff'
  },
  title: {
    margin: '0 0 15px',
    color: '#FFD700'
  },
  message: {
    margin: '0 0 20px',
    lineHeight: 1.5,
    color: '#ccc'
  },
  errorDetails: {
    backgroundColor: '#000',
    color: '#f1f1f1',
    padding: '15px',
    borderRadius: '10px',
    overflowX: 'auto',
    marginBottom: '20px'
  },
  button: {
    backgroundColor: '#FFD700',
    color: '#000',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 22px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};

export default ErrorBoundary;
