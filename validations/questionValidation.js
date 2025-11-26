const Joi = require('joi');

const questionSchema = Joi.object({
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

const choiceSchema = Joi.object({
    choice: Joi.string()
    .min(3)
    .max(30)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Choice is required',
        'string.empty': 'Choice must not be empty',
        'string.min': 'Choice must be more than 4 characters',
        'string.max': 'Choice must be less than 30 characters'
    }),
    isCorrect: Joi.string()
    .valid('true', 'false')
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Choice correct is required',
        'string.empty': 'Choice correct type must not be empty',
        'any.only': 'You provided a wrong Choice'
    }),
})

module.exports = {
    questionSchema,
    choiceSchema
}