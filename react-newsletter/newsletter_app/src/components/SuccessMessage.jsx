function SuccessMessage({ email, onReset }) {
    return (
      <div className="box">
        <h2>Thank You!</h2>
        <p>You’re now subscribed with: <strong>{email}</strong></p>
  
        <button className="secondary" onClick={onReset}>
          Go Back
        </button>
      </div>
    );
  }
  
  export default SuccessMessage;
  