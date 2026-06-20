import "./App.css";
import { useState } from "react";

function App() {
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[phone,setPhone]=useState("");
const handleSubmit = async () => {
  const response = await fetch(
    "http://localhost:5000/api/enquiry",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
      }),
    }
  );

  const data = await response.json();
  alert(data.message);
};






  return (
    <div className="container">
      <div className="hero">
        <h1>AI & Robotics Summer Workshop</h1>
        <p>
          Learn AI and Robotics through exciting hands-on projects and live sessions.
        </p>
        <button className="btn">Enroll Now</button>
      </div>

      <div className="section">
        <h2>Workshop Details</h2>
        <ul>
          <li>Age Group: 8–14 Years</li>
          <li>Duration: 4 Weeks</li>
          <li>Mode: Online</li>
          <li>Fee: ₹2,999</li>
          <li>Start Date: 15 July 2026</li>
        </ul>
      </div>

      <div className="section">
        <h2>Learning Outcomes</h2>
        <ul>
          <li>Understand AI fundamentals</li>
          <li>Build robotics projects</li>
          <li>Learn coding concepts</li>
          <li>Develop problem-solving skills</li>
          <li>Create real-world mini projects</li>
        </ul>
      </div>

      <div className="section">
        <h2>FAQs</h2>
        <p><strong>Do I need prior coding experience?</strong><br />No, beginners are welcome.</p>
        <p><strong>Will recordings be available?</strong><br />Yes, all sessions are recorded.</p>
        <p><strong>What device is required?</strong><br />A laptop or desktop with internet access.</p>
      </div>

      <div className="section">
        <h2>Register Now</h2>
        
           <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          className="submit-btn"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
    </div>
  );
}


export default App;