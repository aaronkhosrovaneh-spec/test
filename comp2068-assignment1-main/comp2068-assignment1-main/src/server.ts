import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoutes from "./routes/bookRoutes";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "fs";
import path from "path";
import { parse } from "yaml";

dotenv.config();

const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Connect the book routes
app.use("/api/books", bookRoutes);

// Simple health-check route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Books API is running."
    });
});

// Load the Swagger YAML documentation
const swaggerPath = path.resolve(
    process.cwd(),
    "docs",
    "swagger.yaml"
);

const swaggerDocument = parse(
    readFileSync(swaggerPath, "utf8")
);

// Display API documentation
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);


const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
    if (!MONGODB_URI) {
        throw new Error(
            "MONGODB_URI is missing from your environment."
        );
    }

    try {
        // Connect to the MongoDB Atlas database
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB.");

        // Start accepting requests
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(
                `Swagger docs: http://localhost:${PORT}/api-docs`
            );
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();
