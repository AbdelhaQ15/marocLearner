const Joi = require('joi');


const attendanceSchema = Joi.object({
    //Down below are body Validations
    status: Joi.string()
    .valid('present', 'absence', 'late')
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Status is required',
        'string.empty': 'Status must not be empty',
         'any.only': 'You provided a wrong status'
    }),
})

module.exports = {
    attendanceSchema
}