
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user");
const { default: Order } = require("../models/Order");

const register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: "Please fill all required fields." });
        }

        const userExists = await userModel.findOne({ email });
        if (userExists) {
            return res.status(409).json({ error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name,
            email,
            phone,
            password: hashedPassword,
        });

        res.status(201).json({ message: "Registered successfully", user });
    } catch (err) {
        console.error("Registration Error:", err);
        res.status(500).json({ error: "Server error during registration" });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    try {
        // Find user by email
        const isExist = await userModel.findOne({ email });
        if (!isExist) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, isExist.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Generate JWT
        const token = jwt.sign({ id: isExist._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        // Set cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // only true in production
            sameSite: "Lax", // or "None" for cross-site cookies (must pair with secure: true)
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        // Send user data (without password)
        res.status(200).json({
            message: "Login successful",
            user: isExist,
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error during login" });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find().select("-password");
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: "Server error while fetching users." });
    }
};

const checkProfileComplete = async (req, res) => {
    try {
        const user = await userModel.findById(req.user._id);

        if (

            !user.phone ||
            !user.address ||
            !user.city ||
            !user.postalCode ||
            !user.country
        ) {
            return res.status(400).json({ error: "Please Complete Profile" });
        } else {
            return res.status(200).json({ message: "Your Profile Is Complete ", user })
        }
    } catch (error) {
        return res.status(500).json({ error: "Server error", error: error.message });
    }
};


const getUserProfile = async (req, res) => {
    const user = await userModel.findById(req.user.id);
    res.json(user);
};

const updateUserProfile = async (req, res) => {
    try {
        const { name, email, phone, city, postalCode, country, address, profilePic } = req.body;

        if (!name || !email) {
            return res.status(400).json({ error: "Name and email are required" });
        }

        const user = await userModel.findByIdAndUpdate(req.user.id, {
            name,
            email,
            phone,
            city,
            postalCode,
            country,
            address,
            profilePic,
        }, { new: true, runValidators: true });

        res.json(user);
    } catch (err) {
        console.error("Error updating profile:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;

        // Only validate role
        if (!role) {
            return res.status(400).json({ error: "Role is required" });
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({ message: "Role updated successfully", user: updatedUser });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }

};



module.exports = {
    register, loginUser, getAllUsers, getUserProfile, updateUserProfile, checkProfileComplete, updateUserRole
};
