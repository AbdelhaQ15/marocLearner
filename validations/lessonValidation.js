const Joi = require('joi');

const lessonSchema = Joi.object({
    subjectId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'subjectId must be a number',
        'any.required': 'subjectId is required'
    }),
    gradeId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'gradeId must be a number',
        'any.required': 'gradeId is required'
    }),
    title: Joi.string()
    .min(4)
    .max(50)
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
    .max(500)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Description is required',
        'string.empty': 'Description must not be empty',
        'string.min': 'Description must be at least 50 characters',
        'string.max': 'Description must be less than 250 characters'
    }),
});

const exerciseSchema = Joi.object({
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
})

const quizSchema = Joi.object({
    title: Joi.string()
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

const gradeParam = Joi.object({
    gradeId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'gradeId must be a number',
        'any.required': 'gradeId is required'
    }),
});

module.exports = {
    lessonSchema,
    exerciseSchema,
    quizSchema,
    gradeParam
}