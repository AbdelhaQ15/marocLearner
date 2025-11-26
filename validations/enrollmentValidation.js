const Joi = require('joi');

const reqEnrollSchema = Joi.object({
    learnerId: Joi.number()
    .integer()
    .required()
    .messages({
        'base.number': 'learnerId must be a number',
        'any.required': 'learnerId is required'
    }),
});

const enrollStatusSchema = Joi.object({
    enrollmentStatus: Joi.string()
    .valid('pending_payment', 'active', 'cancelled')
    .required()
    .messages({
        'any.required: ': 'Title is required',
        'any.only': 'You provided an invalid Status!'
    }),
})

const paymentSchema = Joi.object({
    amount: Joi.number()
    .precision(2)
    .required()
    .messages({
        'any.required': 'Aount is required',
    }),
    paymentDate: Joi.date()
    .required()
    .messages({
        'date.base': 'Payment date must be a valid date',
        'any.required': 'Payment date is required'
    }),
    paymentMethod: Joi.string()
    .valid('bank_transfer', 'credit_card', 'wafacash', 'cashplus')
    .empty('')
    .required()
    .messages({
        'any.required: ': 'Payment method is required',
        'string.empty': 'Payment method must not be empty',
        'any.only': 'You provided a wro ng payment method'
    }),
});




module.exports = {
    reqEnrollSchema,
    enrollStatusSchema,
    paymentSchema
}