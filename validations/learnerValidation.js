const Joi = require('joi');

const learnerprofileSchema = Joi.object({
    gradeLevelId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'gradeLevelId must be a number',
        'any.required': 'gradeLevelId is required'
    }),
    needsTutor: Joi.string()
    .valid('', 'true', 'false')
    .required()
    .messages({
        'any.required: ': 'needsTutor is required',
        'any.only': 'You provided an invalid answer!'
    }),
    preferredClass: Joi.string()
    .valid('', 'private', 'public', 'none')
    .required()
    .messages({
        'any.required: ': 'Preferred class is required',
        'any.only': 'You provided an invalid Preferred class!'
    }),
})

const addsubjectSchema = Joi.object({
    subjectId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'subjectId must be a number',
        'any.required': 'subjectId is required'
    }),
});

const guardSchema = Joi.object({
    name: Joi.string()
    .min(3)
    .max(30)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Name is required',
        'string.empty': 'Name must not be empty',
        'string.min': 'Name must be more than 4 characters',
        'string.max': 'Name must be less than 30 characters'
    }),
    relation: Joi.string()
    .valid('father', 'mother', 'uncle', 'aunt')
    .required()
    .messages({
        'any.required: ': 'Relation is required',
        'any.only': 'You provided an invalid Relation!'
    }),
    phone: Joi.string()
    .regex(/^[0-9]{10}$/)
    .required()
    .messages({
        'string.pattern.base': 'Phone number must be a 10-digit numeric value.'
    }),
    email: Joi.string()
    .email()
    .required()
    .messages({
        'string.email': 'Email type only',
        'any.required': 'Email is required',
    }),
});

const preferedGuard = Joi.object({
    preferred: Joi.string()
    .valid('', 'true', 'false')
    .required()
    .messages({
        'any.required: ': 'Preferred is required',
        'any.only': 'You provided an invalid answer!'
    }),
})



module.exports = {
    learnerprofileSchema,
    addsubjectSchema,
    guardSchema,
    preferedGuard
}