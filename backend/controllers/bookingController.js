import * as Booking from "../models/bookingModel.js";

// ✅ Create booking
export const createBookingController = async (req, res) => {
  try {
    const bookingData = req.body;
    const booking = await Booking.createBooking(bookingData);
    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get bookings by user
export const getUserBookings = async (req, res) => {
  try {
    const user_id = req.params.userId;
    const bookings = await Booking.getBookingsByUser(user_id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all bookings (Admin)
export const getAllBookingsController = async (req, res) => {
  try {
    const bookings = await Booking.getAllBookings();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update booking
export const updateBookingController = async (req, res) => {
  try {
    const booking_id = req.params.bookingId;
    const updated = await Booking.updateBooking(booking_id, req.body);
    if (!updated) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete booking
export const deleteBookingController = async (req, res) => {
  try {
    const booking_id = req.params.bookingId;
    const deleted = await Booking.deleteBooking(booking_id);
    if (!deleted) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
