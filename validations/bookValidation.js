const Joi = require("joi")

const bookValidation = Joi.object({
    title : Joi.string().min(3).max(12).required().messages({
        "string.empty" : "Le titre ne doit pas etre vide www"
    }),
     author : Joi.string().min(3).max(12).required().messages({
        "string.empty" : "Le author ne doit pas etre vide"
    }) ,
     year : Joi.date().min('1900-01-01').max('now').required().messages({
        "date.base" : "L'année doit etre une date",
        "date.min" : `L'année doit etre superieur a 1900`,
        "date.max" : `L'année doit etre inferieur ou egale a ${new Date().getFullYear()}`,
        "any.required" : "L'année est obligatoire"
    }) ,
    //  year : Joi.number().min(1900).max(new Date().getFullYear()).required().messages({
    //     "number.base" : "L'année doit etre un nombre",
    //     "number.min" : `L'année doit etre superieur a 1900`,
    //     "number.max" : `L'année doit etre inferieur ou egale a ${new Date().getFullYear()}`,
    //     "any.required" : "L'année est obligatoire"
    // }) ,
     genre : Joi.string().min(3).max(12).required().messages({
        "string.empty" : "Le author ne doit pas etre vide"
    }) 
})

module.exports = bookValidation
