import { Router } from 'express';
import ListCourseController from '../../app/Controllers/CourseApi/ListCourseController.js';
import GetCourseController from '../../app/Controllers/CourseApi/GetCouserController.js';
import CreateCourseController from '../../app/Controllers/CourseApi/CreateCouserController.js';
import UpdateCourseController from '../../app/Controllers/CourseApi/UpdateCouserController.js';
import DeleteCourseController from '../../app/Controllers/CourseApi/DeleteCouserController.js';


export default (() => {
    const router = Router();

    router.get('/', ListCourseController);

    router.get('/:id', GetCourseController);

    router.post('/', CreateCourseController);

    router.put('/:id', UpdateCourseController);

    router.delete('/:id', DeleteCourseController);

    return router;
})();