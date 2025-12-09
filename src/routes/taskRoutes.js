const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks - Listar todas as tarefas
router.get('/', taskController.getAllTasks);

// GET /api/tasks/:id - Buscar tarefa por ID
router.get('/:id', taskController.getTaskById);

// POST /api/tasks - Criar nova tarefa
router.post('/', taskController.createTask);

// PUT /api/tasks/:id - Atualizar tarefa
router.put('/:id', taskController.updateTask);

// DELETE /api/tasks/:id - Deletar tarefa
router.delete('/:id', taskController.deleteTask);

module.exports = router;

