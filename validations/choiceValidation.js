const Joi = require('joi');

const choiceSchema = Joi.object({
    //Down below are body Validations
    questionId: Joi.string()
    .empty('')
    .required()
    .messages({
        'any.required: ': 'QuestionId is required',
        'string.empty': 'QuestionId must not be empty'
    }),
    choice: Joi.string()
    .empty('')
    .required()
    .messages({
        'any.required: ': 'choiceId is required',
        'string.empty': 'choiceId must not be empty'
    }),
    isCorrect: Joi.boolean().valid('true', 'false')
    .required()
    .messages({
        'any.required: ': 'isCorrect is required',
        'string.empty': 'isCorrect must not be empty'
    })
});

module.exports = {
    choiceSchema
}