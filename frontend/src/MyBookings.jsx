
import { useEffect, useState } from "react";
import { Ticket, CalendarDays, MapPin } from "lucide-react";

const API_URL = "https://eventx-backend-uqmk.onrender.com/api";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [cancellingId, setCancellingId] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem("eventxToken");

                const response = await fetch(`${API_URL}/bookings/my-bookings`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load bookings");
                }

                setBookings(data.bookings || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const handleCancelBooking = async (bookingId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmCancel) return;

        setCancellingId(bookingId);
        setMessage("");

        try {
            const token = localStorage.getItem("eventxToken");

            const response = await fetch(
                `${API_URL}/bookings/${bookingId}/cancel`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Cancellation failed");
            }

            setBookings((previousBookings) =>
                previousBookings.map((booking) =>
                    booking._id === bookingId
                        ? { ...booking, bookingStatus: "cancelled" }
                        : booking
                )
            );

            setMessage("Booking cancelled successfully. Seats have been released.");
        } catch (err) {
            setMessage(err.message);
        } finally {
            setCancellingId(null);
        }
    };

    if (loading) return <p>Loading your bookings...</p>;
    if (error) return <p>{error}</p>;

    return (
        <section className="main-content">
            <h2>My Bookings</h2>

            {bookings.length === 0 ? (
                <p>You haven't booked any tickets yet.</p>
            ) : (
                <div className="event-grid">
                    {bookings.map((booking) => (
                        <div className="event-card" key={booking._id}>
                            <div className="event-info">
                                <span className="event-category">
                                    <Ticket size={15} /> {booking.bookingStatus}
                                </span>

                                <h3>{booking.event?.title || "Event"}</h3>

                                <p>
                                    <CalendarDays size={15} />
                                    {booking.event?.date
                                        ? new Date(booking.event.date).toLocaleDateString("en-IN")
                                        : "Date unavailable"}
                                </p>

                                <p>
                                    <MapPin size={15} />
                                    {booking.event?.city || "Location unavailable"}
                                </p>

                                <p>Tickets: {booking.numberOfTickets}</p>
                                <p>Total: ₹{booking.totalAmount}</p>
                                <p>Reference: {booking.bookingReference}</p>
                                {booking.bookingStatus !== "cancelled" && (
                                    <button
                                        className="login-btn"
                                        onClick={() => handleCancelBooking(booking._id)}
                                        disabled={cancellingId === booking._id}
                                    >
                                        {cancellingId === booking._id
                                            ? "Cancelling..."
                                            : "Cancel Booking"}
                                    </button>
                                )}
                                {message && <p className="auth-message">{message}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default MyBookings;
