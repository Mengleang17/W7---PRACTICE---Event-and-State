import React, { useState } from "react";

function App() {
  // Step 2: Create a state to keep the value of the text entered
  // The type is a String, and the default value is an empty string ""
  const [text, setText] = useState("");

  // Step 1: Create a function to handle the key pressed / change event
  const handleInputChange = (event) => {
    const newValue = event.target.value;
    setText(newValue); // Update the state with the current textfield value
    console.log("Input changed to:", newValue); // Testing the event
  };

  return (
    <main>
      <h1>UPPER CASE CONVERTER</h1>

      <label>ENTER ANY TEXT !</label>
      <br />
      <input 
        type="text" 
        value={text} 
        onChange={handleInputChange} 
        placeholder="Type here..."
      />

      <p>
        <label>HERE IS THE TEXT IN UPPER CASE</label>
        <br />
        {/* Step 3: Display the text in upper case in the second textfield */}
        <input 
          disabled 
          value={text.toUpperCase()} 
        />
      </p>
    </main>
  );
}

export default App;