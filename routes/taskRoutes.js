import express from 'express';
import * as taskCtrl from '../controllers/taskController.js';

const router = express.Router();

router.get('/stats', taskCtrl.getStats);
router.get('/', taskCtrl.getAllTasks);
router.get('/:id', taskCtrl.getTaskById);
router.post('/', taskCtrl.createTask);
router.patch('/:id', taskCtrl.updateTask);
router.delete('/:id', taskCtrl.deleteTask);

export default router;