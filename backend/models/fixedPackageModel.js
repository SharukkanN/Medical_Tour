import db from "../config/db.js";

// Get all fixed packages
export const getAllFixedPackages = async () => {
  const [rows] = await db.query("SELECT * FROM fixed_packages ORDER BY f_id DESC");
  return rows;
};

// Get single fixed package by ID
export const getFixedPackageById = async (id) => {
  const [rows] = await db.query("SELECT * FROM fixed_packages WHERE f_id = ?", [id]);
  return rows[0];
};

// Create new fixed package
export const createFixedPackage = async (data) => {
  const { f_name, f_price } = data;
  const [result] = await db.query(
    "INSERT INTO fixed_packages (f_name, f_price) VALUES (?, ?)",
    [f_name, f_price]
  );
  return { f_id: result.insertId, f_name, f_price };
};

// Update fixed package
export const updateFixedPackage = async (id, data) => {
  const { f_name, f_price } = data;
  await db.query(
    "UPDATE fixed_packages SET f_name = ?, f_price = ? WHERE f_id = ?",
    [f_name, f_price, id]
  );
};

// Delete fixed package
export const deleteFixedPackage = async (id) => {
  await db.query("DELETE FROM fixed_packages WHERE f_id = ?", [id]);
};
