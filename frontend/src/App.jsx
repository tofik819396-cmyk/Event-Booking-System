
import { useState, useEffect } from "react";
import {
  Search, MapPin, Menu, Ticket, Music,
  Trophy, Drama, CalendarDays
} from "lucide-react";
import "./App.css";
import Auth from "./Auth";
import MyBookings from "./MyBookings";
import AdminDashboard from "./AdminDashboard";

const API_URL = "https://eventx-backend-uqmk.onrender.com/api";

function App() {

  const [showAdmin, setShowAdmin] = useState(false);
  const [showBookings, setShowBookings] = useState(false);

  const [ticketCount, setTicketCount] = useState(1);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  const [showAuth, setShowAuth] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("eventxUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("eventxToken");
    localStorage.removeItem("eventxUser");
    setCurrentUser(null);
  };

  const handleBooking = async () => {
    const token = localStorage.getItem("eventxToken");

    if (!token) {
      setBookingMessage("Please sign in before booking.");
      setShowAuth(true);
      return;
    }

    if (!selectedEvent) return;

    setBookingLoading(true);
    setBookingMessage("");

    try {
      const response = await fetch("https://eventx-backend-uqmk.onrender.com/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          eventId: selectedEvent._id,
          numberOfTickets: Number(ticketCount),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setBookingMessage("Booking successful! Reference: " + data.booking.bookingReference);
    } catch (error) {
      setBookingMessage(error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch events from MongoDB backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/events`);

        if (!response.ok) {
          throw new Error("Unable to load events");
        }

        const data = await response.json();
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">EVENT<span>X</span></div>

        <div className="search-box">
          <Search size={19} />
          <input
            placeholder="Search events, concerts, shows..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="nav-right">
          {currentUser && (
            <button
              className="login-btn"
              onClick={() => setShowBookings(!showBookings)}
            >
              My Bookings
            </button>
          )}

          {currentUser?.role === "admin" && (
            <button
              className="login-btn"
              onClick={() => {
                setShowBookings(false);
                setShowAdmin(!showAdmin);
              }}
            >
              Admin Dashboard
            </button>
          )}
          <span><MapPin size={17} /> Gurugram</span>
          {currentUser ? (

            <button className="login-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button
              className="login-btn"
              onClick={() => setShowAuth(true)}
            >
              Sign In
            </button>
          )}
          <Menu size={23} />
        </div>
      </nav>

      {showBookings && currentUser && (
        <MyBookings />
      )}
      
      {showAdmin && currentUser?.role === "admin" && (
  <AdminDashboard />
)}

      <section className="hero">
        <div className="hero-content">
          <p className="tagline">YOUR CITY. YOUR EVENTS.</p>
          <h1>Make Every Moment <span>Memorable.</span></h1>
          <p>
            Discover concerts, comedy, sports and unforgettable
            experiences near you.
          </p>

          <button
            className="explore-btn"
            onClick={() =>
              document.getElementById("events").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Events <Ticket size={18} />
          </button>
        </div>
      </section>

      <main className="main-content" id="events">
        <div className="section-heading">
          <div>
            <p className="tagline">FIND YOUR EXPERIENCE</p>
            <h2>Explore Categories</h2>
          </div>
        </div>

        <div className="categories">
          {[
            { name: "All", icon: <CalendarDays /> },
            { name: "Music", icon: <Music /> },
            { name: "Comedy", icon: <Drama /> },
            { name: "Sports", icon: <Trophy /> },
            { name: "Theatre", icon: <Drama /> },
          ].map((item) => (
            <button
              key={item.name}
              className={`category ${category === item.name ? "active" : ""
                }`}
              onClick={() => setCategory(item.name)}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </div>

        <div className="section-heading events-heading">
          <div>
            <p className="tagline">HANDPICKED FOR YOU</p>
            <h2>Upcoming Events</h2>
          </div>
          <span>{filteredEvents.length} Events</span>
        </div>

        {loading && <p>Loading events...</p>}

        {error && <p className="no-events">{error}</p>}

        {!loading && !error && (
          <div className="event-grid">
            {filteredEvents.map((event) => (
              <div className="event-card" key={event._id}>
                <img
                  src={
                    event.image ||
                    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700"
                  }
                  alt={event.title}
                />

                <div className="event-info">
                  <span className="event-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>
                    <CalendarDays size={15} />
                    {formatDate(event.date)}
                  </p>

                  <p>
                    <MapPin size={15} />
                    {event.city}
                  </p>

                  <div className="card-bottom">
                    <div>
                      <small>Starting from</small>
                      <strong>₹{event.price}</strong>
                    </div>

                    <button
                      onClick={() => setSelectedEvent(event)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredEvents.length === 0 && (
              <p className="no-events">No events found.</p>
            )}
          </div>
        )}
      </main>
      {showAuth && (
        <Auth
          onLogin={setCurrentUser}
          onClose={() => setShowAuth(false)}
        />
      )}

      {selectedEvent && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedEvent(null)}
            >
              ×
            </button>

            <h2>{selectedEvent.title}</h2>

            <p>{formatDate(selectedEvent.date)} · {selectedEvent.city}</p>
            <p>{selectedEvent.venue}</p>

            <h3>Ticket Price: ₹{selectedEvent.price}</h3>
            <p>Available Seats: {selectedEvent.availableSeats}</p>

            <label htmlFor="ticketCount">Number of Tickets</label>

            <input
              id="ticketCount"
              type="number"
              min="1"
              max={selectedEvent.availableSeats}
              value={ticketCount}
              onChange={(e) => setTicketCount(e.target.value)}
            />

            <h3>
              Total Amount: ₹{selectedEvent.price * Number(ticketCount)}
            </h3>

            {bookingMessage && (
              <p className="auth-message">{bookingMessage}</p>
            )}

            <button
              className="explore-btn"
              onClick={handleBooking}
              disabled={bookingLoading}
            >
              {bookingLoading ? "Booking..." : "Confirm Booking"}
            </button>

            <button
              className="explore-btn"
              onClick={() => setSelectedEvent(null)}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <footer>
        <div className="logo">EVENT<span>X</span></div>
        <p>Discover experiences. Create memories.</p>
        <p>© 2026 EventX. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
