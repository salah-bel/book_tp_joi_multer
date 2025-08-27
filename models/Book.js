const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true , "Le titre est obligatoire"],
    minLength : [3 , "Le titre doit contenir au moins 3 caractères"],
    Maxlength : [100 , "Le titre doit contenir au maximum 100 caractères"]
},
  author: { type: String, required: true },
  year: { type: Date, required: true },
  genre: { type: String, required: true }
});


module.exports = mongoose.model('Book', bookSchema);