
const Booking = require("../models/Booking");
const Event = require("../models/Event");

// CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const { eventId, numberOfTickets } = req.body;
const userId = req.user.id;

    if (!userId || !eventId || !numberOfTickets) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (!Number.isInteger(numberOfTickets) || numberOfTickets < 1) {
      return res.status(400).json({
        message: "Invalid ticket quantity",
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    if (event.availableSeats < numberOfTickets) {
      return res.status(400).json({
        message: "Not enough seats available",
      });
    }

    const totalAmount = event.price * numberOfTickets;

    const booking = await Booking.create({
      user: userId,
      event: eventId,
      numberOfTickets,
      totalAmount,
      bookingReference:
        "EVX-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    });

    event.availableSeats -= numberOfTickets;
    await event.save();

    res.status(201).json({
      message: "Booking successful",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// CANCEL BOOKING
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.bookingStatus === "cancelled") {
      return res.status(400).json({
        message: "Booking already cancelled",
      });
    }

    const event = await Event.findById(booking.event);

    if (event) {
      event.availableSeats += booking.numberOfTickets;
      await event.save();
    }

    booking.bookingStatus = "cancelled";
    await booking.save();

    res.status(200).json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("event")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



module.exports = {
  createBooking,
  cancelBooking,
   getMyBookings,
};
