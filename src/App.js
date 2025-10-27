import React, { useState } from "react";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [inputName, setInputName] = useState("");
  const [registeredCourses, setRegisteredCourses] = useState([]);
  const [availableCourses] = useState([
   "Full Stack Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Networks",
    "Cloud Computing",
  ]);
  const [showAvailable, setShowAvailable] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success or error
  const [inlineMessage, setInlineMessage] = useState({}); // { courseName: message }

  // Load previous data on login
  const handleLogin = () => {
    if (inputName.trim() !== "") {
      setStudentName(inputName);
      setLoggedIn(true);
      const savedData = localStorage.getItem("registeredCoursesData");
      const parsedData = savedData ? JSON.parse(savedData) : {};
      setRegisteredCourses(parsedData[inputName] || []);
    }
  };

  // Register course
  const handleRegister = (course) => {
    if (registeredCourses.includes(course)) {
      setInlineMessage((prev) => ({
        ...prev,
        [course]: `⚠️ You are already registered for "${course}".`,
      }));
      setTimeout(
        () => setInlineMessage((prev) => ({ ...prev, [course]: "" })),
        2500
      );
      return;
    }

    const updatedCourses = [...registeredCourses, course];
    setRegisteredCourses(updatedCourses);

    const savedData = localStorage.getItem("registeredCoursesData");
    const parsedData = savedData ? JSON.parse(savedData) : {};
    parsedData[studentName] = updatedCourses;
    localStorage.setItem("registeredCoursesData", JSON.stringify(parsedData));

    setMessageType("success");
    setMessage(`✅ Successfully registered for "${course}"`);
    setTimeout(() => setMessage(""), 3000);
  };

  // Unregister course
  const handleUnregister = (course) => {
    const updatedCourses = registeredCourses.filter((c) => c !== course);
    setRegisteredCourses(updatedCourses);

    const savedData = localStorage.getItem("registeredCoursesData");
    const parsedData = savedData ? JSON.parse(savedData) : {};
    parsedData[studentName] = updatedCourses;
    localStorage.setItem("registeredCoursesData", JSON.stringify(parsedData));

    setMessageType("error");
    setMessage(`❌ Unregistered from "${course}"`);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setInputName("");
    setShowAvailable(false);
    setMessage("");
  };

  return (
    <div className="app-container">
      <h1 className="portal-title">🎓 Course Registration Portal</h1>

      {!loggedIn ? (
        <div className="login-card">
          <h2>Student Login</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
          />
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      ) : (
        <div className="dashboard">
          <div className="header">
            <h2>Welcome, {studentName} 👋</h2>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>

          <div className="section">
            <h3>Registered Courses</h3>
            {registeredCourses.length === 0 ? (
              <p className="empty-text">No courses registered yet.</p>
            ) : (
              <ul className="course-list">
                {registeredCourses.map((course, index) => (
                  <li key={index}>
                    {course}
                    <button
                      className="unregister-btn"
                      onClick={() => handleUnregister(course)}
                    >
                      Unregister
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            className="show-btn"
            onClick={() => setShowAvailable(!showAvailable)}
          >
            {showAvailable ? "Hide Available Courses" : "Show Available Courses"}
          </button>

          {showAvailable && (
            <div className="section">
              <h3>Available Courses</h3>
              <ul className="course-list">
                {availableCourses.map((course, index) => (
                  <li key={index}>
                    <div>
                      {course}
                      {inlineMessage[course] && (
                        <p className="inline-error">{inlineMessage[course]}</p>
                      )}
                    </div>
                    <button
                      className="register-btn"
                      onClick={() => handleRegister(course)}
                    >
                      Register
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {message && (
            <div
              className={`message-fixed ${
                messageType === "error" ? "error" : "success"
              }`}
            >
              {message}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
