import { useState } from "react";
import NewsletterForm from "./components/NewsletterForm";
import SuccessMessage from "./components/SuccessMessage";

function App() {
  const [email, setEmail] = useState("");

  return (
    <div className="app-container">
      {!email ? (
        <NewsletterForm onSuccess={setEmail} />
      ) : (
        <SuccessMessage email={email} onReset={() => setEmail("")} />
      )}
    </div>
  );
}

export default App;
