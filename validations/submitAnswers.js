//This is for attempt Route POST API submitAnswers
const Joi = require('joi');

const answersSchema = Joi.object({
    //Down below are body Validations
    questionId: Joi.string()
    .empty('')
    .required()
    .messages({
        'any.required: ': 'QuestionId is required',
        'string.empty': 'QuestionId must not be empty'
    }),
    choiceId: Joi.string()
    .empty('')
    .required()
    .messages({
        'any.required: ': 'choiceId is required',
        'string.empty': 'choiceId must not be empty'
    }),
    shortAnswer: Joi.string()
    .alphanum()
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Answer is required',
        'string.empty': 'Answer must not be empty'
    }),
    isCorrect: Joi.boolean().valid('true', 'false')
    .required()
    .messages({
        'any.required: ': 'isCorrect is required',
        'string.empty': 'isCorrect must not be empty'
    })
});


module.exports = {
    answersSchema
}

