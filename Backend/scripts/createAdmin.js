const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const createAdmin = async () => {
    try {
        await connectDB();

        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password || password.length < 8) {
            throw new Error("Set admin email and a password of at least 8 characters");
        }

        const existingAdmin = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingAdmin) {
            console.log("Email already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        await User.create({
            name: "System Admin",
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();