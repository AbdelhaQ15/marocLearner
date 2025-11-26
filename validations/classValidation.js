const Joi = require('joi');

const classSchema = Joi.object({
    //Down below are body Validations
    tutorId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'tutorId must be a number',
        'any.required': 'tutorId is required'
    }),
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
    .max(30)
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Title is required',
        'string.empty': 'Title must not be empty',
        'string.min': 'Title must be more than 4 characters',
        'string.max': 'Title must be less than 30 characters'
    }),
    desc: Joi.string()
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
    price: Joi.number()
    .min(0)
    .precision(2)
    .required()
    .messages({
        'any.required': 'Price is required',
        'string.min': 'Price must be over 0dh'
    }),
    maxStudents: Joi.number()
    .integer()
    .min(0)
    .max(7)
    .required()
    .messages({
        'any.required': 'Student number in class is required',
        'string.min': 'Class student should be at least 1'
    }),
    scheduleDay: Joi.date()
    .required()
    .messages({
        'date.base': 'Schedule day must be a valid date',
        'any.required': 'Schedule day is required'
    })
});




module.exports = {
    classSchema
}