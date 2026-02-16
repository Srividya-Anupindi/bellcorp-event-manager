import React, { useEffect, useState } from "react";

function App() {
  const [events, setEvents] = useState([]);

  // Fetch events from backend
  useEffect(() => {
    fetch("https://bellcorp-event-manager.onrender.com")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.log(err));
  }, []);

  const registerEvent = (eventId) => {
    fetch("http://localhost:5000/api/registrations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: 1,
        eventId: eventId
      })
    })
      .then(res => res.json())
      .then(data => alert(data.message))
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bellcorp Event Manager</h1>

      {events.length === 0 ? (
        <p>Loading events...</p>
      ) : (
        events.map(event => (
          <div
            key={event.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <h3>{event.name}</h3>
            <p><b>Location:</b> {event.location}</p>
            <p><b>Date:</b> {event.date}</p>
            <p><b>Category:</b> {event.category}</p>

            <button onClick={() => registerEvent(event.id)}>
              Register
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
