
const validateHeaders = (userSchema) => 
    (req, res, next) => {
        const { error, value } = userSchema.validate(req.body);
        if(error)
            return next({ statusCode: 400, message: message });
        req.body = value;
        next();
}

module.exports = validateHeaders;