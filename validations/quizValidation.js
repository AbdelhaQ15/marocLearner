const Joi = require('joi');

const questionSchema = Joi.object({
    quizId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'quizId must be a number',
        'any.required': 'quizId is required'
    }),
    questions: Joi.string()
    .min(4)
    .max(30)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Question is required',
        'string.empty': 'Question must not be empty',
        'string.min': 'Question must be more than 4 characters',
        'string.max': 'Question must be less than 30 characters'
    }),
    type: Joi.string()
    .valid('multiple_choice', 'credit_card', 'true_false', 'short_answer')
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Question type method is required',
        'string.empty': 'Question type must not be empty',
        'any.only': 'You provided a wrong Question type'
    }),
    difficulty: Joi.string()
    .valid('easy', 'medium', 'hard')
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Difficulty type method is required',
        'string.empty': 'Difficulty type must not be empty',
        'any.only': 'You provided a wrong Difficulty level'
    }),
});

const learnerParam = Joi.object({
    learnerId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'learnerId must be a number',
        'any.required': 'learnerId is required'
    }),
});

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


module.exports = {
    questionSchema,
    learnerParam,
    quizSchema
}