import * as Package from "../models/packageModel.js";

// Get all packages
export const getPackages = async (req, res) => {
  try {
    const packages = await Package.getAllPackages();
    res.json(packages);
  } catch (err) {
    console.error("Error fetching packages:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get package by ID
export const getPackage = async (req, res) => {
  try {
    const pkg = await Package.getPackageById(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  } catch (err) {
    console.error("Error fetching package:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Create package
export const createPackage = async (req, res) => {
  try {
    const pkg = await Package.createPackage(req.body);
    res.status(201).json(pkg);
  } catch (err) {
    console.error("Error creating package:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update package
export const updatePackage = async (req, res) => {
  try {
    const rows = await Package.updatePackage(req.params.id, req.body);
    if (rows === 0) return res.status(404).json({ message: "Package not found" });
    res.json({ message: "Package updated" });
  } catch (err) {
    console.error("Error updating package:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete package
export const deletePackage = async (req, res) => {
  try {
    const rows = await Package.deletePackage(req.params.id);
    if (rows === 0) return res.status(404).json({ message: "Package not found" });
    res.json({ message: "Package deleted" });
  } catch (err) {
    console.error("Error deleting package:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Count packages (for dashboard)
export const getPackageCount = async (req, res) => {
  try {
    const count = await Package.countPackages();
    res.json({ count });
  } catch (err) {
    console.error("Error counting packages:", err);
    res.status(500).json({ message: "Server error" });
  }
};
