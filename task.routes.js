import { Router } from 'express';
import { authRequired } from '../middlewares/auth.js';
import { createTask, getTasks, getTaskById, updateTask, deleteTask } from '../controllers/task.controller.js';

const router = Router();
router.use(authRequired); // toda la ruta /api/tasks está protegida

router.post('/', createTask);       // POST /api/tasks
router.get('/', getTasks);          // GET /api/tasks
router.get('/:id', getTaskById);    // GET /api/tasks/:id
router.put('/:id', updateTask);     // PUT /api/tasks/:id
router.delete('/:id', deleteTask);  // DELETE /api/tasks/:id

export default router;
