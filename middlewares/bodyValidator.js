const Joi = require('joi');

const bodyValidator = (Schema) => 
    (req, res, next) => {
        const { error, value } = Schema.validate(req.body);
        if(error)
            return next({ statusCode: 400, message: error.details[0].message  });

        req.body = value;
        next();
}

const idParamValidator = (Schema) => 
    (req, res, next) => {
        const { error, value } = Schema.validate(req.params);
        if(error)
            return next({ statusCode: 400, message: error.details[0].message  });

        req.params = value;
        next();
}

module.exports = {
    bodyValidator,
    idParamValidator
}