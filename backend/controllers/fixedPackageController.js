import * as FixedPackage from "../models/fixedPackageModel.js";

// GET all fixed packages
export const getAllFixedPackagesController = async (req, res) => {
  try {
    const data = await FixedPackage.getAllFixedPackages();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch fixed packages", error: err.message });
  }
};

// GET single fixed package
export const getFixedPackageByIdController = async (req, res) => {
  try {
    const data = await FixedPackage.getFixedPackageById(req.params.id);
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch package", error: err.message });
  }
};

// POST create fixed package
export const createFixedPackageController = async (req, res) => {
  try {
    const data = await FixedPackage.createFixedPackage(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to create package", error: err.message });
  }
};

// PUT update fixed package
export const updateFixedPackageController = async (req, res) => {
  try {
    await FixedPackage.updateFixedPackage(req.params.id, req.body);
    res.status(200).json({ message: "Package updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update package", error: err.message });
  }
};

// DELETE fixed package
export const deleteFixedPackageController = async (req, res) => {
  try {
    await FixedPackage.deleteFixedPackage(req.params.id);
    res.status(200).json({ message: "Package deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete package", error: err.message });
  }
};
