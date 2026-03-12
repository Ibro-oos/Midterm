import { Task } from '../models/Task.js';

// GET /tasks 
export const getAllTasks = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = status ? { status } : {};
        const tasks = await Task.find(filter);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /tasks/:id
export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({ message: 'Invalid ID format or task not found' });
    }
};

// POST /tasks
export const createTask = async (req, res) => {
    try {
        const savedTask = await Task.create(req.body);
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// PATCH /tasks/:id 
export const updateTask = async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } // new: true вернет обновленный объект, а не старый
        );
        if (!updatedTask) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE /tasks/:id
export const deleteTask = async (req, res) => {
    try {
        const result = await Task.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET /tasks/stats 
export const getStats = async (req, res) => {
    try {
        const stats = await Task.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);

        const result = { todo: 0, inProgress: 0, done: 0 };
        
        stats.forEach(s => {
            if (s._id === 'todo') result.todo = s.count;
            if (s._id === 'in-progress') result.inProgress = s.count;
            if (s._id === 'done') result.done = s.count;
        });
        
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};