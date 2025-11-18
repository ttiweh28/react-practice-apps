import { useState } from "react";

function NewsletterForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    onSuccess(email);
  };

  return (
    <form onSubmit={handleSubmit} className="box">
      <label>Email Address</label>

      <input 
        type="email"
        placeholder="enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">Subscribe</button>
    </form>
  );
}

export default NewsletterForm;
