import express from "express";
import {
  getPackages,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
  getPackageCount,
} from "../controllers/packageController.js";

const router = express.Router();

router.get("/", getPackages);          // GET all packages
router.get("/:id", getPackage);        // GET package by ID
router.post("/", createPackage);       // POST create package
router.put("/:id", updatePackage);     // PUT update package
router.delete("/:id", deletePackage);  // DELETE package

// Count for dashboard
router.get("/count/all", getPackageCount);

export default router;
