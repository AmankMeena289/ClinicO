// Adds sample doctors for local development. Run from the backend folder: npm run seed
// Safe to run repeatedly: doctors whose email already exists are left unchanged.
import "dotenv/config"
import bcrypt from "bcrypt"
import mongoose from "mongoose"
import connectDB from "../config/mongodb.js"
import doctorModel from "../models/doctorModel.js"

const SAMPLE_PASSWORD = "doctor12345"

// name, email, speciality, degree, experience, fees, avatar colour
const samples = [
    ["Dr. Asha Verma", "asha@example.com", "General physician", "MBBS", "4 Year", 500, "#5f6fff"],
    ["Dr. Neha Kapoor", "neha@example.com", "Gynecologist", "MBBS, MS", "6 Year", 800, "#d9468f"],
    ["Dr. Rohan Iyer", "rohan@example.com", "Dermatologist", "MBBS, MD", "3 Year", 600, "#0f9d8a"],
    ["Dr. Kabir Sethi", "kabir@example.com", "Pediatricians", "MBBS, DCH", "5 Year", 550, "#e07b00"],
    ["Dr. Meera Nair", "meera@example.com", "Neurologist", "MBBS, DM", "8 Year", 1200, "#7c3aed"],
    ["Dr. Vikram Rao", "vikram@example.com", "Gastroenterologist", "MBBS, DM", "7 Year", 1000, "#2563eb"],
]

// Inline SVG avatar, so sample data does not need Cloudinary
const avatar = (name, colour) => {
    const initials = name.replace("Dr. ", "").split(" ").map((part) => part[0]).join("")
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${colour}"/><text x="150" y="150" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="110" fill="#fff">${initials}</text></svg>`
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`
}

const seed = async () => {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Refusing to add sample doctors in production")
    }

    await connectDB()
    const password = await bcrypt.hash(SAMPLE_PASSWORD, 10)
    let added = 0

    for (const [name, email, speciality, degree, experience, fees, colour] of samples) {
        const result = await doctorModel.updateOne(
            { email },
            {
                $setOnInsert: {
                    name,
                    password,
                    image: avatar(name, colour),
                    speciality,
                    degree,
                    experience,
                    about: `${name} is a sample ${speciality.toLowerCase()} profile for local development.`,
                    available: true,
                    fees,
                    slots_booked: {},
                    address: { line1: "12 Sample Road", line2: "Demo City" },
                    date: Date.now(),
                },
            },
            { upsert: true }
        )
        added += result.upsertedCount
    }

    console.log(`Added ${added} sample doctors, ${samples.length - added} already present`)
}

try {
    await seed()
} catch (error) {
    console.error(error.message)
    process.exitCode = 1
} finally {
    await mongoose.disconnect()
}
