const express = require("express");
const app = express();
exports.app = app;
require("dotenv").config();
const port = process.env.PORT || 3000;
const ejs = require("ejs");
const helmet = require("helmet");
const schema = require("./validations/bookValidation");
const { validate } = require("./middlewares/validation");
const Book = require("./models/Book");
const getDatabase = require("./config/db");
//middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(helmet());
app.set("view engine", "ejs");

const bookValidation = require("./validations/bookValidation");
function bookValidationMiddleware(req, res, next) {
  const { value, error } = bookValidation.validate(req.body, {});
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  //  req.body = value
  next();
}
app.post("/add-book", bookValidationMiddleware, async (req, res) => {
  try {
    const book = new Book(req.body);
    let newBook = await book.save();
    if (!newBook) {
      return res
        .status(400)
        .json({ message: "Erreur lors de l'ajout du livre" });
    }
    return res.status(201).json({ message: "Livre ajouté avec succès", newBook });
  } catch (err) {
    console.error("Error adding book:", err);
    return res.status(500).json({ message: "Erreur interne du serveur" });
  }
});

// Start the server
app.listen(port, () => {
  getDatabase();
  console.log(`Server is running at http://localhost:${port}`);
});
