const express = require('express');
const app = express();
require('dotenv').config();
const cookieParser = require('cookie-parser');

const errorHandler = require('./middlewares/errorHandler');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


const authRoute = require('./routes/auth');
const userRoute = require('./routes/users');
const learnerRoute = require('./routes/learner');
const tutorRoute = require('./routes/tutor');
const subjectRoute = require('./routes/subjects');
const gradeRoute = require('./routes/gradelevel');
const lessonRoute = require('./routes/lesson');
const exerciseRoute = require('./routes/exercise');
const quizRoute = require('./routes/quiz');
const questionRoute = require('./routes/question');
const choiceRoute = require('./routes/choice');
const attemptRoute = require('./routes/attempt');
const classRoute = require('./routes/class');
const enrollmentRoute = require('./routes/enrollment');
const paymentRoute = require('./routes/payment');
const announcementRoute = require('./routes/announcement');
const sessionRoute = require('./routes/session');
const attendanceRoute = require('./routes/attendance');
const notificationRoute = require('./routes/notification');
const { notFound } = require('./routes/notFound');



app.use('/auth', authRoute);
app.use('/users', userRoute);
app.use('/learners', learnerRoute);
app.use('/tutors', tutorRoute);
app.use('/subjects', subjectRoute);
app.use('/grade-level', gradeRoute);
app.use('/lessons', lessonRoute);
app.use('/exercises', exerciseRoute);
app.use('/quiz', quizRoute);
app.use('/questions', questionRoute);
app.use('/choices', choiceRoute);
app.use('/attempts', attemptRoute);
app.use('/classes', classRoute);
app.use('/enrollment', enrollmentRoute);
app.use('/payments', paymentRoute);
app.use('/announcements', announcementRoute);
app.use('/sessions', sessionRoute);
app.use('/attendance', attendanceRoute);
app.use('/notifications', notificationRoute);



//Not found API
app.use(notFound);
//Global error handler middleware
app.use(errorHandler);


const PORT = process.env.PORT;
app.listen(PORT, (err) => {
    if(err)
        next();
    console.log(`Server listening on PORT: ${PORT}`)
})