const Joi = require('joi');

const sessionSchema = Joi.object({
    //Body validation for session creating
    tutorId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'tutorId must be a number',
        'any.required': 'tutorId is required'
    }),
    roomCode: Joi.string().guid({ version: ['uuidv4'] }).required(),

    startTime: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/) // Basic pattern for YYYY-MM-DD HH:MM:SS
    .messages({
    'string.pattern.base': 'Start time must be in YYYY-MM-DD HH:MM:SS format',
    }),
    endTime: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/) // Basic pattern for YYYY-MM-DD HH:MM:SS
    .messages({
    'string.pattern.base': 'End time must be in YYYY-MM-DD HH:MM:SS format',
    }),
});

const attendanceSchema = Joi.object({
    enrollmentId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'enrollmentId must be a number',
        'any.required': 'enrollmentId is required'
    }),
    status: Joi.string()
    .valid('present', 'absence', 'late')
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Status type method is required',
        'string.empty': 'Status type must not be empty',
        'any.only': 'You provided a wrong student status'
    }),
});


module.exports = {
    sessionSchema,
    attendanceSchema
}