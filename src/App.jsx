import { useState } from "react";
import "./App.css";
import Welcome from "./components/Welcome";
import Button from "./components/Button";
import { Hello, HelloWithoutJSX } from "./Hello";
import { UserProfile } from "./components/UserProfile";
import { ContactForm } from "./components/ContactForm";
import { StyledForm } from "./components/StyledForm";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>React Repetition One</h1>
      <Welcome name="Artur" />
      <Welcome name="Vishwas!" />
      <Button title="Click Me" />
      <Hello />
      <HelloWithoutJSX />
      <UserProfile />
      <ContactForm />
      <StyledForm />
    </div>
  );
}

export default App;
