const Joi = require('joi');

const tutorprofileSchema = Joi.object({
    bio: Joi.string()
    .min(50)
    .max(250)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Biography is required',
        'string.empty': 'Biography must not be empty',
        'string.min': 'Biography must be at least 50 characters',
        'string.max': 'Biography must be less than 250 characters'
    }),
});

const subjectSchema = Joi.object({
    subjectId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'subjectId must be a number',
        'any.required': 'subjectId is required'
    }),
});

const gradelevelSchema = Joi.object({
    gradeLevelId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'gradeLevelId must be a number',
        'any.required': 'gradeLevelId is required'
    }),
});




module.exports = {
    tutorprofileSchema,
    subjectSchema,
    gradelevelSchema
}