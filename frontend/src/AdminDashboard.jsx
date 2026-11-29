
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

const API_URL = "https://eventx-backend-uqmk.onrender.com/api";

function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Music",
    date: "",
    time: "",
    venue: "",
    city: "",
    price: "",
    totalSeats: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const loadEvents = async () => {
    try {
      const response = await fetch(`${API_URL}/events`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load events");
      }

      setEvents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleCreateEvent = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("eventxToken");

      const response = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          totalSeats: Number(formData.totalSeats),
          availableSeats: Number(formData.totalSeats),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Event creation failed");
      }

      setMessage("Event created successfully!");

      setFormData({
        title: "",
        description: "",
        category: "Music",
        date: "",
        time: "",
        venue: "",
        city: "",
        price: "",
        totalSeats: "",
        image: "",
      });

      loadEvents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const startEdit = (event) => {
    setEditingId(event._id);

    setFormData({
      title: event.title || "",
      description: event.description || "",
      category: event.category || "Music",
      date: event.date
        ? new Date(event.date).toISOString().split("T")[0]
        : "",
      time: event.time || "",
      venue: event.venue || "",
      city: event.city || "",
      price: event.price ?? "",
      totalSeats: event.totalSeats ?? "",
      image: event.image || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleUpdateEvent = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("eventxToken");

      const response = await fetch(
        `${API_URL}/events/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
            totalSeats: Number(formData.totalSeats),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Event update failed");
      }

      setMessage("Event updated successfully!");
      setEditingId(null);

      setFormData({
        title: "",
        description: "",
        category: "Music",
        date: "",
        time: "",
        venue: "",
        city: "",
        price: "",
        totalSeats: "",
        image: "",
      });

      loadEvents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDelete = async (eventId) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      const token = localStorage.getItem("eventxToken");

      const response = await fetch(
        `${API_URL}/events/${eventId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setMessage("Event deleted successfully!");
      loadEvents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (

    <section className="admin-dashboard">

      <div className="create-event-form">
        <h3>Create New Event</h3>

        <form onSubmit={editingId ? handleUpdateEvent : handleCreateEvent}>
          <input
            name="title"
            placeholder="Event Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Event Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Music">Music</option>
            <option value="Comedy">Comedy</option>
            <option value="Sports">Sports</option>
            <option value="Drama">Drama</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <input
            name="time"
            placeholder="Time (e.g. 7:00 PM)"
            value={formData.time}
            onChange={handleChange}
            required
          />

          <input
            name="venue"
            placeholder="Venue"
            value={formData.venue}
            onChange={handleChange}
            required
          />

          <input
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Ticket Price"
            min="0"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="totalSeats"
            placeholder="Total Seats"
            min="1"
            value={formData.totalSeats}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Event Image URL (optional)"
            value={formData.image}
            onChange={handleChange}
          />

<button type="submit" className="login-btn">
  {editingId ? "Update Event" : "Create Event"}
</button>

{editingId && (
  <button
    type="button"
    className="delete-event-btn"
    onClick={() => {
      setEditingId(null);
      setFormData({
        title: "",
        description: "",
        category: "Music",
        date: "",
        time: "",
        venue: "",
        city: "",
        price: "",
        totalSeats: "",
        image: "",
      });
    }}
  >
    Cancel Edit
  </button>
)}
        </form>
      </div>
      <h2>Admin Dashboard</h2>
      <p>Manage all events from here.</p>

      {message && <p>{message}</p>}

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        <div className="admin-event-list">
          {events.map((event) => (
            <div className="admin-event-item" key={event._id}>
              <div>
                <h3>{event.title}</h3>
                <p>{event.category} | {event.city}</p>
                <p>Price: ₹{event.price}</p>
                <p>Available Seats: {event.availableSeats}</p>
              </div>

              <button
                onClick={() => startEdit(event)}
                className="login-btn"
              >
                Edit Event
              </button>

              <button
                onClick={() => handleDelete(event._id)}
                className="delete-event-btn"
              >
                Delete Event
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminDashboard;
