import express from "express";
import {
  createBookingController,
  getUserBookings,
  getAllBookingsController,
  updateBookingController,
  deleteBookingController,
} from "../controllers/bookingController.js";

const router = express.Router();

// Create booking
router.post("/create", createBookingController);

// Get bookings by user
router.get("/user/:userId", getUserBookings);

// Get all bookings (admin)
router.get("/all", getAllBookingsController);

// Update booking
router.put("/update/:bookingId", updateBookingController);

// Delete booking
router.delete("/delete/:bookingId", deleteBookingController);

export default router;
