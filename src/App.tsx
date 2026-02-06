import { useState } from "react";
import { Input } from "./components/Input/Input";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="test-container">
      <h1>My Component Library</h1>

      <section className="component-section">
        <h2>Input Component</h2>

        <div className="input-group">
          <label>Standard with Clear button:</label>
          <Input
            placeholder="Type something..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            clearable
            onClear={() => setText("")}
          />
        </div>

        <div className="input-group">
          <label>Password with Toggle:</label>
          <Input
            type="password"
            placeholder="Enter your secret"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </section>
    </div>
  );
}

export default App;
