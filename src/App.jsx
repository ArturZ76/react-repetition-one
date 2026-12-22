import { useState } from "react";
import "./App.css";
import Welcome from "./components/Welcome";
import Button from "./components/Button";
import { Hello, HelloWithoutJSX } from "./Hello";
import { UserProfile } from "./components/UserProfile";
import { ContactForm } from "./components/ContactForm";
import { StyledForm } from "./components/StyledForm";
import { Product } from "./Product";
import { Greeting } from "./components/Greeting";
import { CardWrapper } from "./components/CardWraper";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>React Repetition One</h1>
      {/* <Greeting name="Artur" message="Good morning" />
      <Greeting name="Vishwas" />
      <Greeting message="Have a nice morning" />
      <Greeting /> */}
      {/* <Welcome name="Artur" wishes="Have a nice day" />
      <Welcome name="Vishwas!" wishes="Be brave!" />
      <Button title="Click Me" /> */}
      {/* <Hello />
      <HelloWithoutJSX />
      <UserProfile />
      <ContactForm />
      <StyledForm /> */}
      {/* <Product
        title="Gaming Laptop"
        price={1299.99}
        inStock={true}
        categories={["Electronics", "Computers", "Gaming"]}
      /> */}
      <CardWrapper title="User Profile">
        <p>Bruce Wayne</p>
        <b>batman@dc.com</b>
        <button>Edit Profile</button>
      </CardWrapper>
    </div>
  );
}

export default App;
