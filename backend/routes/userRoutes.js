const express = require("express");
const { register, loginUser, getAllUsers, getUserProfile, updateUserProfile, checkProfileComplete, updateUserRole, } = require("../controllers/userController.js");
const authMiddleware = require("../middleware/Auth.js");
const upload = require("../middleware/uploads");
const router = express.Router();

// Create
router.post("/", register);
router.post("/login", loginUser);
router.get("/getAllUsers", getAllUsers);
router.get("/check-profile", authMiddleware, checkProfileComplete);
router.get("/profile", authMiddleware, getUserProfile);
router.put("/profile", authMiddleware, updateUserProfile);
router.put("/update-role/:id", updateUserRole);

module.exports = router;
