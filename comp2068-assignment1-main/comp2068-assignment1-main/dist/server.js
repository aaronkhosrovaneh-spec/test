"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const bookRoutes_1 = __importDefault(require("./routes/bookRoutes"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const yaml_1 = require("yaml");
dotenv_1.default.config();
const app = (0, express_1.default)();
// Parse incoming JSON request bodies
app.use(express_1.default.json());
// Connect the book routes
app.use("/api/books", bookRoutes_1.default);
// Simple health-check route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Books API is running."
    });
});
// Load the Swagger YAML documentation
const swaggerPath = path_1.default.resolve(process.cwd(), "docs", "swagger.yaml");
const swaggerDocument = (0, yaml_1.parse)((0, fs_1.readFileSync)(swaggerPath, "utf8"));
// Display API documentation
app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocument));
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
async function startServer() {
    if (!MONGODB_URI) {
        throw new Error("MONGODB_URI is missing from your environment.");
    }
    try {
        // Connect to the MongoDB Atlas database
        await mongoose_1.default.connect(MONGODB_URI);
        console.log("Connected to MongoDB.");
        // Start accepting requests
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}
startServer();
