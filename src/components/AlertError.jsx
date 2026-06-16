function AlertError({ error }) {
  return (
    <div className="error-wrapper">
      <div className="error-card">
        <div className="error-icon">⚠️</div>

        <h2>Oops! Something went wrong</h2>
        <p>{error.message || "Unexpected error occurred"}</p>

        <button onClick={error.retry}>🔄 Try Again</button>
      </div>
    </div>
  );
}

export default AlertError;
