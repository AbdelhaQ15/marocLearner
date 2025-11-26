const Joi = require('joi');

const paramSchema = Joi.object({
    id: Joi.number()
    .integer()
    .required()
    .messages({
        'number.base': 'Id must be a number',
        'any.required': 'Id is required'
    }),
});

module.exports = {
    paramSchema
}

