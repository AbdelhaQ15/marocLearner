const Joi = require('joi');

const subjectSchema = Joi.object({
    name: Joi.string()
    .min(4)
    .max(30)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Title is required',
        'string.empty': 'Title must not be empty',
        'string.min': 'Title must be more than 4 characters',
        'string.max': 'Title must be less than 30 characters'
    }),
    description: Joi.string()
    .min(50)
    .max(300)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Description is required',
        'string.empty': 'Description must not be empty',
        'string.min': 'Description must be at least 50 characters',
        'string.max': 'Description must be less than 250 characters'
    }),
});

module.exports = {
    subjectSchema
}