exports.validate =(schema)=> {

    return (req, res, next) => {
    const { value, error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
        const errors = error.details.map(err => err.message);
        return res.status(400).json({ errors });
    }
    req.body = value;
    next();
    }
}

