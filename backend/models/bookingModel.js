import pool from "../config/db.js";

// ✅ Create a new booking
export const createBooking = async (data) => {
  const {
    user_id = null,
    user_name,
    user_email,
    user_mobile = null,
    user_country,
    user_passport,
    package_title,
    f_name = "",          // optional tests or empty
    booking_fees,
    booking_status = "Pending"
  } = data;

  const [result] = await pool.query(
    `INSERT INTO bookings
      (user_id, user_name, user_email, user_mobile, user_country, user_passport, package_title, f_name, booking_fees, booking_status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      user_name,
      user_email,
      user_mobile,
      user_country,
      user_passport,
      package_title,
      f_name,
      booking_fees,
      booking_status
    ]
  );

  return { booking_id: result.insertId, ...data };
};

// ✅ Get bookings by user
export const getBookingsByUser = async (user_id) => {
  const [rows] = await pool.query(
    "SELECT * FROM bookings WHERE user_id=? ORDER BY booking_id DESC",
    [user_id]
  );
  return rows;
};

// ✅ Get all bookings
export const getAllBookings = async () => {
  const [rows] = await pool.query(
    "SELECT * FROM bookings ORDER BY booking_id DESC"
  );
  return rows;
};

// ✅ Update booking
export const updateBooking = async (booking_id, data) => {
  const [result] = await pool.query(
    "UPDATE bookings SET ? WHERE booking_id=?",
    [data, booking_id]
  );
  return result.affectedRows;
};

// ✅ Delete booking
export const deleteBooking = async (booking_id) => {
  const [result] = await pool.query(
    "DELETE FROM bookings WHERE booking_id=?",
    [booking_id]
  );
  return result.affectedRows;
};
