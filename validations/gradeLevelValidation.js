const Joi = require('joi');

const gradelevelSchema = Joi.object({
    name: Joi.string()
    .min(4)
    .max(30)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Name is required',
        'string.empty': 'Name must not be empty',
        'string.min': 'Name must be more than 4 characters',
        'string.max': 'Name must be less than 30 characters'
    }),
    stage: Joi.string()
    .valid('Primary', 'Middle', 'High', 'University')
    .required()
    .messages({
        'any.required: ': 'Stage is required',
        'any.only': 'You provided an invalid Stage!'
    }),
    description: Joi.string()
    .min(50)
    .max(250)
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
    gradelevelSchema
}