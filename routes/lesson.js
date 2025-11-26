const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { lessonSchema, gradeParam, exerciseSchema, quizSchema } = require('../validations/lessonValidation');

//Controller
const lessonController = require('../controllers/lessonController');

//List lessons filtered by subjectLearner and grade_level
router.get('/subject/:id/grade-level/:gradeId',
    idParamValidator(paramSchema),
    idParamValidator(gradeParam),
    lessonController.getAllLessons);

//Get lesson details
router.get('/:id',
    idParamValidator(paramSchema),
    lessonController.getOneLesson);

//Create lesson only by admins
router.post('/',
    bodyValidator(lessonSchema),
    lessonController.addLesson);

//Update lesson only by admins
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(lessonSchema),
    lessonController.updateLesson);

//Delete lesson only by admins
router.delete('/:id',
    idParamValidator(paramSchema),
    lessonController.deleteLesson);


//Exercises
//List exercises for each lesson
router.get('/:id/exercise',
    idParamValidator(paramSchema),
    lessonController.getLessonExercises);

//Create exercise for a lesson
router.post('/:id/exercise',
    idParamValidator(paramSchema),
    bodyValidator(exerciseSchema),
    lessonController.addExercise);

//Quiz
//List quizzes for each lesson
router.get('/:id/quiz',
    idParamValidator(paramSchema),
    lessonController.quizzesLesson);

//Create quiz for a specific lesson
router.post('/:id/quiz',
    idParamValidator(paramSchema),
    bodyValidator(quizSchema),
    lessonController.createQuiz);



module.exports = router;