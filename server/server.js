import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

// dotenv konfiguratsiyasi
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173", // Frontend URL
    credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// MongoDB ulanishi
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/blogsite", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.error("MongoDB ulanish xatosi:", error);
        process.exit(1);
    }
};

// Test route
app.get("/", (req, res) => {
    res.json({ 
        message: "Blog Site Server ishlamoqda!", 
        status: "success",
        port: PORT 
    });
});

// Test API route
app.get("/api/test", (req, res) => {
    res.json({ 
        message: "API ishlamoqda!",
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use("*", (req, res) => {
    res.status(404).json({ 
        message: "Route topilmadi",
        path: req.originalUrl 
    });
});

// Error handler
app.use((error, req, res, next) => {
    console.error("Server xatosi:", error);
    res.status(500).json({ 
        message: "Server xatosi yuz berdi",
        error: process.env.NODE_ENV === 'development' ? error.message : 'Ichki server xatosi'
    });
});

// Serverni ishga tushirish
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`🚀 Server http://localhost:${PORT} da ishlamoqda`);
            console.log(`📱 Frontend: http://localhost:5173`);
            console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (error) {
        console.error("Server ishga tushirishda xato:", error);
        process.exit(1);
    }
};

startServer();