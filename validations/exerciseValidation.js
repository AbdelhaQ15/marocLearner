const Joi = require('joi');

const exerciseSchema = Joi.object({
    lessonId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'lessonId must be a number',
        'any.required': 'lessonId is required'
    }),
    prompt: Joi.string()
    .min(10)
    .max(500)
    .required()
    .messages({
        'any.required': 'Exercise prompt is required',
        'string.empty': 'Exercise prompt must not be empty',
        'string.min': 'Exercise prompt must be at least 10 characters long',
        'string.max': 'Exercise prompt must be less than 500 characters'
    }),
    difficulty: Joi.string()
    .valid('easy', 'medium', 'hard')
    .required()
    .messages({
        'any.required: ': 'Difficulty is required',
        'any.only': 'You provided an invalid difficulty!'
    }),
    url: Joi.string()
    .uri()
    .messages({
        'string.uri': 'Please provide a valid website URL.'
    })
});

const correctionSchema = Joi.object({
    tutorId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'tutorId must be a number',
        'any.required': 'tutorId is required'
    }),
    correction: Joi.string()
    .empty('')
    .min(20)
    .max(500)
    .required()
    .messages({
        'any.required': 'Correction is required',
        'string.empty': 'Correctioncannot be empty',
        'string.min': 'Correction should be at least 20 characters',
        'max.string': 'Correction should be at less than 250 character',
    }),
});



module.exports = {
    exerciseSchema,
    correctionSchema
}