import pool from "../config/db.js";

// Get all packages
export const getAllPackages = async () => {
  const [rows] = await pool.query("SELECT * FROM packages");
  return rows;
};

// Get package by ID
export const getPackageById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM packages WHERE package_id = ?", [id]);
  return rows[0];
};

// Create package
export const createPackage = async (packageData) => {
  const {
    package_title,
    package_age,
    package_gender,
    package_includes,
    package_price,
  } = packageData;

  const [result] = await pool.query(
    `INSERT INTO packages (package_title, package_age, package_gender, package_includes, package_price) 
     VALUES (?, ?, ?, ?, ?)`,
    [package_title, package_age, package_gender, package_includes, package_price]
  );

  return { package_id: result.insertId, ...packageData };
};

// Update package
export const updatePackage = async (id, packageData) => {
  const [result] = await pool.query("UPDATE packages SET ? WHERE package_id = ?", [packageData, id]);
  return result.affectedRows;
};

// Delete package
export const deletePackage = async (id) => {
  const [result] = await pool.query("DELETE FROM packages WHERE package_id = ?", [id]);
  return result.affectedRows;
};

// Count packages (optional, like doctors dashboard)
export const countPackages = async () => {
  const [[{ count }]] = await pool.query("SELECT COUNT(*) AS count FROM packages");
  return count;
};
