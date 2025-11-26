const nodeMailer = require('nodemailer');
console.log(process.env.EMAIL_PASSWORD)


async function sendMail(email, subject, body) {

    const transporter = await nodeMailer.createTransport({
        host: 'smtp.gmail.com',
        service: 'gmail',
        port: 465,
        secure: true,
        auth: {
            user: 'louishunter070@gmail.com',
            pass: process.env.EMAIL_PASSWORD
        }
    });

    transporter.verify(async(error) => {
        if(!error) {
            const sendVerification = await transporter.sendMail({
                from: '<lifelive088@gmail.com>',
                to: email,
                subject: subject,
                html: body,
            });
            return sendVerification;
        }
        else {
            return console.error('SMTP Failed');
        }
    });
}

module.exports = {
    sendMail
};