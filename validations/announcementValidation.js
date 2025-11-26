const Joi = require('joi');


const newAnnounSchema = Joi.object({
    //Down below are body Validations
    content: Joi.string()
    .empty('')
    .min(20)
    .max(250)
    .required()
    .messages({
        'any.required': 'Announcement content is required',
        'string.empty': 'Announcement content cannot be empty',
        'string.min': 'Announcement content should be at least 20 characters',
        'max.string': 'Announcement content should be at less than 250 character',
    }),
});



module.exports = {
    newAnnounSchema
}