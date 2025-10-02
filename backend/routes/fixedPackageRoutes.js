import express from "express";
import {
  getAllFixedPackagesController,
  getFixedPackageByIdController,
  createFixedPackageController,
  updateFixedPackageController,
  deleteFixedPackageController
} from "../controllers/fixedPackageController.js";

const router = express.Router();

router.get("/", getAllFixedPackagesController);
router.get("/:id", getFixedPackageByIdController);
router.post("/", createFixedPackageController);
router.put("/:id", updateFixedPackageController);
router.delete("/:id", deleteFixedPackageController);

export default router;
