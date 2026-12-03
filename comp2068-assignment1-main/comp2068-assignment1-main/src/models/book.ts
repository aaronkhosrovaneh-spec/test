import mongoose, { Schema } from "mongoose";

// Define the properties a book will have
const setSchema = new Schema({
    title: {
        type: String
    }
    author: {
        type: String
    }
    publishedYear {
        type: Number
    }
});

// Define the structure of a book in MongoDB
const bookSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    publishedYear: {
        type: Number,
        required: true
    }
});

// Create and export the Book model
const Book = mongoose.model('Book', bookSchema);
export default Book;